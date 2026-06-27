import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Doctor from "@/components/Doctor";
import CTABanner from "@/components/CTABanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet Dr. S. Gowtham BDS, Government Registered Dental Surgeon at SS Dental Care Tamil Nadu.",
};

export default function DoctorsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="section-dark py-24 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              Expert Team
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Meet Our <span className="text-gradient">Expert Dentist</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto">
              Skilled, compassionate, and dedicated to giving you the best dental experience.
            </p>
          </div>
        </section>
        <Doctor />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
