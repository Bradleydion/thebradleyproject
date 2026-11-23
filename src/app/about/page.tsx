import About from "./About";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — The Bradley Project",
  description: "Bradley Dion: writer, founder of The Bradley Project, and builder of the Sequins app. Queer-led, based in Portland, OR.",
};

export default function AboutPage() {
  return <About />;
}
