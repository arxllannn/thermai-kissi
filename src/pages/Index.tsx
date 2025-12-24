import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PromoBanner from "@/components/PromoBanner";
import Services from "@/components/Services";
import BanyaGuide from "@/components/BanyaGuide";
import OurStory from "@/components/OurStory";
import Reviews from "@/components/Reviews";
import PrivateEvents from "@/components/PrivateEvents";
import PricingHours from "@/components/PricingHours";
import Location from "@/components/Location";
import EmailSignup from "@/components/EmailSignup";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <PromoBanner />
        <Services />
        <BanyaGuide />
        <OurStory />
        <Reviews />
        <PrivateEvents />
        <PricingHours />
        <Location />
        <EmailSignup />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
