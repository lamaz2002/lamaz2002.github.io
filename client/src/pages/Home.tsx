import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";
import { SoftwareProjects } from "@/sections/SoftwareProjects";
import { Stories } from "@/sections/Stories";
import { UXProduct } from "@/sections/UXProduct";
import { useSite } from "@/contexts/SiteContext";

export default function Home() {
  const { content } = useSite();

  return (
    <div className="flex min-h-screen flex-col">
      <a className="skip-link" href="#main">
        {content.ui.skip}
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <UXProduct />
        <Projects />
        <SoftwareProjects />
        <Stories />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
