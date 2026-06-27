import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Testimonials",
  description: "Read what our happy patients say about SS Dental Care and Dr. S. Gowtham BDS.",
};

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="section-dark py-24 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              Patient Stories
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Real <span className="text-gradient">Patient Stories</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto">
              Hear from our patients about their experience with SS Dental Care.
            </p>
          </div>
        </section>
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
