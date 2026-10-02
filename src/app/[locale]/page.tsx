import About from "@/sections/About/About";
import Blog from "@/sections/Blog/Blog";
import Contact from "@/sections/Contact/Contact";
import Hero from "@/sections/Hero/Hero";
import Projects from "@/sections/Projects/Projects";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Blog />
      <Contact />
    </main>
  );
}
