import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import Specialities from "@/components/Specialities";
import DoctorSection from "@/components/DoctorSection";
import Subscriptions from "@/components/Subscriptions";
import VolunteerSection from "@/components/VolunteerSection";
import VideoSection from "@/components/VideoSection";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Careers from "@/components/Careers";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen font-poppins">
      <Navbar />
      <Hero />
      <About />
      <HowItWorks />
      <Specialities />
      <DoctorSection />
      <Subscriptions />
      <VolunteerSection />
      <VideoSection />
      <Testimonials />
      <Contact />
      <Careers />
      <Footer />
    </div>
  );
};

export default Index;
