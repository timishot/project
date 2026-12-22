import About from "@/components/site/About";
import Contact from "@/components/site/Contact";
import Hero from "@/components/site/Hero";
import Nav from "@/components/site/Nav";
import Process from "@/components/site/Process";
import SmoothScroll from "@/components/site/SmoothScroll";
import Work from "@/components/site/Work";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Process />
        <Contact />
      </main>
    </>
  );
}
