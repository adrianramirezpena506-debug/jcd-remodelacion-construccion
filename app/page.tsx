import About from "@/components/About";
import Contact from "@/components/Contact";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import ProcessResults from "@/components/ProcessResults";
import ProjectCta from "@/components/ProjectCta";
import Projects from "@/components/Projects";
import RoofingFeature from "@/components/RoofingFeature";
import Services from "@/components/Services";
import VideoSection from "@/components/VideoSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Services />
        <Projects />
        <About />
        <RoofingFeature />
        <Process />
        <ProcessResults />
        <VideoSection />
        <ProjectCta />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
