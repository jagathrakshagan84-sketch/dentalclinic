import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about treatments, pricing, appointments at SS Dental Care.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="section-dark py-24 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              Questions and Answers
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto">
              Everything you need to know before your dental visit.
            </p>
          </div>
        </section>
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
