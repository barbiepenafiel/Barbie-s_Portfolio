import Navbar from "@/components/navbar";
import PageTransition from "@/components/page-transition";
import FloatingSocials from "@/components/floating-socials";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fffdf4]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-200/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] translate-x-1/3 translate-y-1/3 rounded-full bg-yellow-100/70 blur-3xl" />
      </div>
      <Navbar />
      <PageTransition>
        <main className="relative">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Skills />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </PageTransition>
      <FloatingSocials />
    </div>
  );
}
