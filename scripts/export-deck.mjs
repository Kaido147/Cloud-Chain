import { execSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const PORT = 3099;
const DEBUG_PORT = 9345;
const TARGET_URL = `http://127.0.0.1:${PORT}/deck`;
const OUTPUT_PDF = path.resolve(
  process.cwd(),
  "docs",
  "CARL-ARBOLADO-CloudChain-Summit-Deck.pdf"
);

const BROWSER_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function killTree(pid) {
  if (!pid) return;
  try {
    if (process.platform === "win32") {
      execSync(`taskkill /F /T /PID ${pid}`, { stdio: "ignore" });
    } else {
      process.kill(pid, "SIGKILL");
    }
  } catch {
    // already exited
  }
}

async function waitForHttp(url, maxAttempts = 40) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // retry
    }
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();

    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = nextId++;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() {
          ws.close();
        },
      });
    });

    ws.addEventListener("error", (err) => reject(err));
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) {
          rej(new Error(msg.error.message));
        } else {
          res(msg.result);
        }
      }
    });
  });
}

async function main() {
  const browserExe = BROWSER_CANDIDATES.find((p) => existsSync(p));
  if (!browserExe) {
    throw new Error("Could not find Chrome or Edge installation for PDF rendering.");
  }

  console.log(`[1/4] Starting Next.js server on port ${PORT}...`);
  const nextBin = path.resolve(process.cwd(), "node_modules/next/dist/bin/next");
  const nextProc = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    stdio: "ignore",
  });

  const userDataDir = mkdtempSync(path.join(tmpdir(), "cloudchain-deck-cdp-"));
  let browserProc = null;

  try {
    await waitForHttp(TARGET_URL, 50);

    console.log(`[2/4] Launching headless Chromium (${path.basename(browserExe)})...`);
    browserProc = spawn(
      browserExe,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        `--user-data-dir=${userDataDir}`,
        `--remote-debugging-port=${DEBUG_PORT}`,
        "about:blank",
      ],
      { stdio: "ignore" }
    );

    const listRes = await waitForHttp(`http://127.0.0.1:${DEBUG_PORT}/json/list`, 40);
    const targets = await listRes.json();
    const pageTarget = targets.find((t) => t.type === "page") ?? targets[0];
    if (!pageTarget?.webSocketDebuggerUrl) {
      throw new Error("No DevTools page target available.");
    }

    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1920,
      height: 1080,
      deviceScaleFactor: 2,
      mobile: false,
    });

    console.log(`[3/4] Loading ${TARGET_URL} and awaiting fonts & high-res photos...`);
    await cdp.send("Page.navigate", { url: TARGET_URL });

    await cdp.send("Runtime.evaluate", {
      awaitPromise: true,
      expression: `
        (async () => {
          while (document.readyState !== 'complete') {
            await new Promise(r => setTimeout(r, 100));
          }
          if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
          }
          const imgs = Array.from(document.querySelectorAll('img'));
          await Promise.all(imgs.map(async (img) => {
            if (!img.complete) {
              await new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              });
            }
            if (img.decode) {
              try { await img.decode(); } catch {}
            }
          }));
          await new Promise(r => setTimeout(r, 400));
          return imgs.length;
        })()
      `,
    });

    console.log(`[4/4] Streaming 12 zero-margin 16:9 widescreen slides (1920×1080)...`);
    const pdfResult = await cdp.send("Page.printToPDF", {
      landscape: false,
      printBackground: true,
      paperWidth: 20, // 1920px @ 96dpi
      paperHeight: 11.25, // 1080px @ 96dpi (exact 16:9)
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
      preferCSSPageSize: false,
      scale: 1,
      transferMode: "ReturnAsStream",
    });

    const chunks = [];
    if (pdfResult.stream) {
      while (true) {
        const readRes = await cdp.send("IO.read", {
          handle: pdfResult.stream,
          size: 512 * 1024,
        });
        if (readRes.data) {
          chunks.push(
            readRes.base64Encoded
              ? Buffer.from(readRes.data, "base64")
              : Buffer.from(readRes.data, "utf8")
          );
        }
        if (readRes.eof) break;
      }
      await cdp.send("IO.close", { handle: pdfResult.stream });
    } else if (pdfResult.data) {
      chunks.push(Buffer.from(pdfResult.data, "base64"));
    }

    mkdirSync(path.dirname(OUTPUT_PDF), { recursive: true });
    const pdfBuffer = Buffer.concat(chunks);
    writeFileSync(OUTPUT_PDF, pdfBuffer);
    cdp.close();

    console.log(
      `SUCCESS: Saved ${(pdfBuffer.length / (1024 * 1024)).toFixed(2)} MB presentation deck to ${OUTPUT_PDF}`
    );
  } finally {
    killTree(browserProc?.pid);
    killTree(nextProc?.pid);
    await sleep(250);
    try {
      rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup lock
    }
  }
  process.exit(0);
}

main().catch((err) => {
  console.error("Deck export failed:", err);
  process.exit(1);
});
