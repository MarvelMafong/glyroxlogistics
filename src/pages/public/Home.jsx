// src/pages/public/Home.jsx
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "../../components/layout/Navbar.jsx";
import Footer from "../../components/layout/Footer.jsx";
import Tawkto from "../../components/layout/Tawkto.jsx";

// Sections
import Hero from "../../components/home/Hero.jsx";
import Partners from "../../components/home/Partners.jsx";
import Services from "../../components/home/Services.jsx";
import StatsStrip from "../../components/home/StatsStrip.jsx";
import WhyChooseUs from "../../components/home/WhyChooseUs.jsx";
import ProcessSteps from "../../components/home/ProcessSteps.jsx";
import QuoteTestimonials from "../../components/home/QuoteTestimonials.jsx";
import FAQAccordion from "../../components/home/FAQAccordion.jsx";
import BlogPreview from "../../components/home/BlogPreview.jsx";

// ✅ FIX: import + render the same component name
import QuoteFormSection from "../../components/home/QuoteFormSection.jsx";
import ContactSection from "../../components/home/ContactSection.jsx";

import FinalCTA from "../../components/home/FinalCTA.jsx";

export default function Home() {
  const location = useLocation();

  // ✅ when coming back from Blog/BlogPost, jump to the right section
  useEffect(() => {
    const id = location.state?.scrollTo;
    if (!id) return;

    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);

    return () => clearTimeout(t);
  }, [location.state]);

  return (
    <>
      <Helmet>
        <title>Glyrox | Logistics Tracking & Freight Services</title>
        <meta
          name="description"
          content="Track shipments, request quotes, and get real-time logistics updates with Glyrox."
        />
        <link rel="canonical" href="/" />

        <meta
          property="og:title"
          content="Glyrox | Logistics Tracking & Freight Services"
        />
        <meta
          property="og:description"
          content="Track shipments, request quotes, and get real-time logistics updates with Glyrox."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <Tawkto />
      <Navbar />

      <main>
        <Hero />
        <Partners />
        <Services />
        <StatsStrip />
        <WhyChooseUs />
        <ProcessSteps />
        <QuoteTestimonials />
        <FAQAccordion />

        {/* ✅ Quote form section */}
        <QuoteFormSection />

        {/* ✅ Contact form section */}
        <ContactSection />

        <BlogPreview />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}