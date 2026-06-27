import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Gallery from "@/components/Gallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "View our modern dental clinic facilities and patient smiles at SS Dental Care.",
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="section-dark py-24 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              Gallery
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Clinic Photos & <span className="text-gradient">Results</span>
            </h1>
            <p className="text-white/60 text-xl max-w-2xl mx-auto">
              See our state-of-the-art facilities and stunning smile transformations.
            </p>
          </div>
        </section>
        <Gallery />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
