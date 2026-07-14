import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Offer from "./components/Offer";
import Gallery from "./components/Gallery";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import HowToOrder from "./components/HowToOrder";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#030303] text-gray-100 flex flex-col font-sans selection:bg-amber-500/25 selection:text-amber-200">
      {/* Premium Floating Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Full-screen Hero Banner */}
        <Hero />

        {/* Editorial Brand Manifesto / About */}
        <About />

        {/* Exclusive Core Offers */}
        <Offer />

        {/* Filterable Image Grid Portfolio & Lightbox */}
        <Gallery />

        {/* Core Design & Manufacturing Benefits */}
        <WhyUs />

        {/* Slider & Testimonial Submission Coupon Reward Engine */}
        <Testimonials />

        {/* Step-by-Step Custom Order Guide */}
        <HowToOrder />

        {/* Interactive Consultation Form & Map Details */}
        <Contact />
      </main>

      {/* Brand Slogan and Metadata Footer */}
      <Footer />
    </div>
  );
}
