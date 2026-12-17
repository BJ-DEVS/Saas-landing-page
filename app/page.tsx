import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import About from "@/Components/About";
import Solution from "@/Components/Solution";
import CaseStudies from "@/Components/CaseStudies";
import Pricing from "@/Components/Pricing";
import Faq from "@/Components/Faq";
import Cta from "@/Components/Cta";
import Footer from "@/Components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div id="home"><Hero /></div>
      <div id="about" className="scroll-mt-24"><About /></div>
      <div id="solutions" className="scroll-mt-24"><Solution /></div>
      <div id="case-studies" className="scroll-mt-24"><CaseStudies /></div>
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </>
  );
}