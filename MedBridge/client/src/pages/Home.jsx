import Navbar from "../components/Home/Navbar";
import Hero from "../components/Home/Hero";
import StatsSection from "../components/Home/StatsSection";
import HowItWorks from "../components/Home/HowItWorks";
import WhyMedBridge from "../components/Home/WhyMedBridge";
import ImpactSection from "../components/Home/ImpactSection";
import Testimonials from "../components/Home/Testimonials";
import FAQSection from "../components/Home/FAQSection";
import HomeFooter from "../components/Home/HomeFooter";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <StatsSection />
      <HowItWorks />
      <WhyMedBridge />
      <ImpactSection />
      <Testimonials />
      <FAQSection />
      <HomeFooter />
    </div>
  );
}

export default Home;