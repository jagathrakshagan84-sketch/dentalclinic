import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Services from "@/components/Services";
import CTABanner from "@/components/CTABanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dental Services",
  description: "Comprehensive dental services at SS Dental Care — General Dentistry, Cosmetic Dentistry, Implants, Orthodontics, Whitening, Root Canal and more.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="section-dark py-24 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              What We Offer
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Our Dental <span className="text-gradient">Services</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto">
              Comprehensive dental care from routine check-ups to advanced smile transformations.
              All under one roof, by expert hands.
            </p>
          </div>
        </section>
        <Services />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
