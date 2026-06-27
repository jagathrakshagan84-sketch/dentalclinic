import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact SS Dental Care. Two locations in Tamil Nadu. Call +91 90036 26781 or WhatsApp us for appointments and inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        <section className="section-dark py-20 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              Get In Touch
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Contact <span className="text-gradient">SS Dental Care</span>
            </h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              We're here to help! Reach out to us via phone, WhatsApp, or visit one of our two clinic branches.
            </p>
          </div>
        </section>

        <section className="section-light py-16 px-4">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-6">
                {/* Branch 1 */}
                <div className="glass-card-light p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="font-bold text-dark">Branch 1 — P K Pudur</h2>
                      <p className="text-gray-400 text-sm">Main Branch</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">Bus Stop, P K Pudur, Kannapalli, Tamil Nadu – 638504</p>
                  <div className="space-y-3">
                    <a href="tel:+919003626781" className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors">
                      <Phone className="w-4 h-4" />
                      <span className="font-medium">+91 90036 26781</span>
                    </a>
                    <div className="flex items-center gap-3 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Mon–Sat: 9:30 AM – 8:00 PM | Sun: By Appointment</span>
                    </div>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/PKPudurSSDental"
                    target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
                    Get Directions →
                  </a>
                </div>

                {/* Branch 2 */}
                <div className="glass-card-light p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h2 className="font-bold text-dark">Branch 2 — Ammapettai</h2>
                      <p className="text-gray-400 text-sm">Second Branch</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">JPGW+J2H, Ammapettai, Tamil Nadu – 638311</p>
                  <div className="space-y-3">
                    <a href="tel:+918508333337" className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors">
                      <Phone className="w-4 h-4" />
                      <span className="font-medium">+91 85083 33337</span>
                    </a>
                    <div className="flex items-center gap-3 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Mon–Sat: 9:30 AM – 8:00 PM | Sun: By Appointment</span>
                    </div>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/AmmapettaiSSDental"
                    target="_blank" rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-secondary font-semibold text-sm hover:underline">
                    Get Directions →
                  </a>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/919003626781?text=Hi%20SS%20Dental%20Care%2C%20I%20have%20a%20question."
                  target="_blank" rel="noopener noreferrer"
                  className="btn-whatsapp w-full flex items-center justify-center gap-3 py-5 text-lg">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat with Us on WhatsApp
                </a>
              </div>

              {/* Map embed placeholder + info */}
              <div className="space-y-6">
                <div className="rounded-3xl overflow-hidden shadow-xl" style={{height: "350px", background: "linear-gradient(135deg, #0B1120, #0F1E3D)", border: "1px solid rgba(15,98,254,0.2)"}}>
                  <iframe
                    src="https://maps.google.com/maps?q=P+K+Pudur+Kannapalli+Tamil+Nadu&output=embed"
                    className="w-full h-full"
                    loading="lazy"
                    title="SS Dental Care Branch 1 Location"
                    aria-label="Google Maps showing SS Dental Care Branch 1 location"
                  />
                </div>
                <div className="glass-card-light p-6">
                  <h3 className="font-bold text-dark mb-4">Emergency Dental Care</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    Experiencing a dental emergency? We prioritize emergency cases and try to see you the same day.
                    Call us immediately at:
                  </p>
                  <a href="tel:+919003626781"
                    className="btn-primary w-full flex items-center justify-center gap-2 text-sm">
                    <Phone className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">Call Emergency: +91 90036 26781</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
