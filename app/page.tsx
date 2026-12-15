import Hero from "@/components/home/Hero";
import { About, Contact, Experience, SelectedWork, Writing } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Writing />
      <About />
      <Contact />
    </>
  );
}
