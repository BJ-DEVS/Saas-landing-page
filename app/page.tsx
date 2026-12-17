import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import About from "@/Components/About";
import StatsSection from "@/Components/StatsSection";
import Solution from "@/Components/Solution";
import CaseStudies from "@/Components/CaseStudies";
import Cta from "@/Components/Cta";
import Footer from "@/Components/Footer";
import Pricing from "@/Components/Pricing";
import Faq from "@/Components/Faq";

export default function Home() {
  return (
    <>
      <Navbar />
       <main>
         <Hero/>
      <About/>
      <StatsSection/>
      <Solution/>
      <CaseStudies/>
         <Pricing />
         <Faq />
         <Cta />
         <Footer />
       </main>
    
    </>
  );
}