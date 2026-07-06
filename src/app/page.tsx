import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { Process } from "@/components/Process";
import { Principles } from "@/components/Principles";
import { AboutMe } from "@/components/AboutMe";
import { Services } from "@/components/Services";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <Services />
        <Process />
        <Principles />
        <AboutMe />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
