import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AppointmentForm from "@/components/AppointmentForm";
import { Calendar, Clock, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Book a dental appointment at SS Dental Care with Dr. S. Gowtham BDS. Convenient online booking or WhatsApp appointment system.",
};

export default function AppointmentPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-20">
        {/* Header */}
        <section className="section-dark py-20 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              Book Now
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Book Your <span className="text-gradient">Appointment</span>
            </h1>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              Fill in your details below and we'll confirm your appointment via WhatsApp instantly.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 px-4 section-light">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form */}
              <div className="lg:col-span-2">
                <div className="glass-card-light p-8">
                  <h2 className="heading-md text-dark mb-2">Patient Information</h2>
                  <p className="text-gray-400 text-sm mb-8">All fields marked with * are required.</p>
                  <AppointmentForm />
                </div>
              </div>

              {/* Sidebar info */}
              <div className="space-y-6">
                <div className="glass-card-light p-6">
                  <h3 className="font-bold text-dark mb-4">Clinic Branches</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-primary font-semibold text-sm mb-1">Branch 1 — P K Pudur</p>
                      <div className="flex gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <p className="text-gray-500 text-sm">Bus Stop, P K Pudur, Kannapalli, Tamil Nadu – 638504</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-primary font-semibold text-sm mb-1">Branch 2 — Ammapettai</p>
                      <div className="flex gap-2">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <p className="text-gray-500 text-sm">JPGW+J2H, Ammapettai, Tamil Nadu – 638311</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-card-light p-6">
                  <h3 className="font-bold text-dark mb-4">Working Hours</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Monday – Saturday</span>
                      <span className="text-dark font-medium text-sm">9:30 AM – 8:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">Sunday</span>
                      <span className="text-primary font-medium text-sm">Appointment Only</span>
                    </div>
                  </div>
                </div>

                <div className="glass-card-light p-6">
                  <h3 className="font-bold text-dark mb-4">Quick Contact</h3>
                  <div className="space-y-3">
                    <a href="tel:+919003626781" className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors">
                      <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium text-sm">+91 90036 26781</span>
                    </a>
                    <a
                      href="https://wa.me/919003626781?text=Hi%20SS%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 text-gray-600 hover:text-green-600 transition-colors">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background: "rgba(37,211,102,0.1)"}}>
                        <svg viewBox="0 0 24 24" fill="#25D366" className="w-4 h-4">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                      </div>
                      <span className="font-medium text-sm">WhatsApp Us</span>
                    </a>
                  </div>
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
