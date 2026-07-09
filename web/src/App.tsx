import { Nav } from "./components/Nav";
import { Footer } from "./sections/Footer";
import { GetAgent } from "./sections/GetAgent";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Idea } from "./sections/Idea";
import { Problem } from "./sections/Problem";
import { ProofStrip } from "./sections/ProofStrip";
import { Theater } from "./sections/Theater";

export default function App() {
  return (
    <>
      <Nav />
      <main className="snap-root">
        <Hero />
        <Problem />
        <Idea />
        <HowItWorks />
        <Theater />
        <ProofStrip />
        <GetAgent />
      </main>
      <Footer />
    </>
  );
}
