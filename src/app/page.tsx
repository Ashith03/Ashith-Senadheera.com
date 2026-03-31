import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import Skills from "@/components/skills/Skills";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-start w-full">
      <Hero />
      <About />
      <ProjectsGrid />
      <Skills />
      <Contact />
    </div>
  );
}
