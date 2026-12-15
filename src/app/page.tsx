import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { HowIWork } from "@/components/sections/HowIWork";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowIWork />
        <ToolsMarquee />
      </main>
    </>
  );
}
