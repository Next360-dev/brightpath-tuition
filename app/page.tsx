import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Subjects from "@/components/Subjects";
import Programs from "@/components/Programs";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function Home() {
  return (
    <ScrollRevealProvider>
      <Header />

      <main className="flex-grow overflow-x-hidden">
        <Hero />
        <Marquee />
        <About />
        <WhyChooseUs />
        <Subjects />
        <Programs />
        <Features />
        <Pricing />
        <CTA />
      </main>

      <Footer />
    </ScrollRevealProvider>
  );
}
