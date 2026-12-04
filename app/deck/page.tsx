import type { Metadata } from "next";
import { PresentationDeckSlides } from "@/components/deck/PresentationDeckSlides";

export const metadata: Metadata = {
  title: "CloudChain Summit '26 — 16:9 Presentation Deck | Carl V. Arbolado",
  description:
    "12-slide 1920x1080 widescreen creative presentation deck for CloudChain Summit: Blockchain and Web3 in AWS.",
};

export default function PresentationDeckPage() {
  return <PresentationDeckSlides />;
}
