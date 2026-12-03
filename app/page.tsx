import { Navigation } from "@/components/Navigation/Navigation";
import { About } from "@/src/components/sections/About";
import { Contact } from "@/src/components/sections/Contact";
import { Footer } from "@/src/components/sections/Footer";
import { Hero } from "@/src/components/sections/Hero";
import { Process } from "@/src/components/sections/Process";
import { Services } from "@/src/components/sections/Services";

/** Головна (кожна секція сама дає фон на всю ширину й контейнер 1296 px): секції в порядку з docs/homepage.md — nav, hero, services, about, process, contact, footer. */
export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
