import Hero from "@/components/home/Hero";
import { About, Contact, Experience, SelectedWork, Skills, Writing } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Skills />
      <Writing />
      <About />
      <Contact />
    </>
  );
}
