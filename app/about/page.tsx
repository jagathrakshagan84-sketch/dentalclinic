import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Image from "next/image";
import Link from "next/link";
import { Shield, Award, Users, Heart, Eye, Target } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about SS Dental Care and Dr. S. Gowtham BDS — Government Registered Dental Surgeon with 10+ years experience serving Tamil Nadu.",
};

const values = [
  { icon: Heart, title: "Patient First", desc: "Every decision we make is centered around your comfort, safety, and satisfaction." },
  { icon: Shield, title: "Clinical Excellence", desc: "We follow the highest standards of dental care using evidence-based practices." },
  { icon: Users, title: "Family Care", desc: "We treat every patient like family — with warmth, respect, and personalized attention." },
  { icon: Award, title: "Continuous Learning", desc: "Dr. Gowtham regularly updates skills with the latest techniques and technologies." },
];

const milestones = [
  { year: "2012", title: "Clinic Founded", desc: "SS Dental Care established with a vision to provide quality dental care in Tamil Nadu." },
  { year: "2015", title: "Second Branch", desc: "Expanded to Ammapettai to serve more patients across the region." },
  { year: "2018", title: "Advanced Equipment", desc: "Upgraded to state-of-the-art digital X-ray and modern dental chairs." },
  { year: "2021", title: "5000+ Patients", desc: "Reached the milestone of serving 5000+ satisfied patients and counting." },
  { year: "2024", title: "New Facility", desc: "Renovated the Ammapettai branch with premium dental equipment and modern interiors." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">
        {/* Hero */}
        <section className="section-dark py-24 px-4">
          <div className="container-custom text-center">
            <div className="section-label mb-4">
              <span className="w-8 h-px bg-secondary" />
              About Us
              <span className="w-8 h-px bg-secondary" />
            </div>
            <h1 className="heading-xl text-white mb-4">
              Our Story & <span className="text-gradient">Mission</span>
            </h1>
            <p className="text-white/60 text-xl max-w-3xl mx-auto">
              SS Dental Care was founded with a simple mission: to make premium, compassionate dental care
              accessible to every family in Tamil Nadu.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="section-light py-20 px-4">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary mb-6">
                  <span className="w-8 h-px bg-primary/50" />
                  Our Story
                </div>
                <h2 className="heading-lg text-dark mb-6">
                  Over a Decade of{" "}
                  <span style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Trusted Care
                  </span>
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-4">
                  Founded by Dr. S. Gowtham BDS, SS Dental Care began as a small clinic with one chair and
                  a big dream — to give every patient the smile they deserve. Over the years, we've grown
                  to two fully-equipped branches serving thousands of families across Tamil Nadu.
                </p>
                <p className="text-gray-500 leading-relaxed mb-6">
                  Dr. Gowtham is a Government Registered Dental Surgeon (Reg. No: 26877) who combines
                  clinical expertise with genuine compassion. His philosophy is simple: treat every patient
                  with the same care you'd give your own family.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: "10+", label: "Years" },
                    { value: "5000+", label: "Patients" },
                    { value: "2", label: "Branches" },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-4 rounded-2xl"
                      style={{ background: "rgba(15,98,254,0.05)", border: "1px solid rgba(15,98,254,0.1)" }}>
                      <div className="text-3xl font-bold text-primary mb-1" style={{ fontFamily: "var(--font-playfair)" }}>{s.value}</div>
                      <div className="text-gray-500 text-sm">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: "4/3" }}>
                <Image src="/images/clinic-exterior.jpg" alt="SS Dental Care Clinic" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission Vision */}
        <section className="section-dark py-20 px-4">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: Target, title: "Our Mission", color: "#0F62FE", text: "To provide world-class dental care with compassion, integrity, and affordability — making healthy, beautiful smiles accessible to every family in Tamil Nadu and beyond." },
                { icon: Eye, title: "Our Vision", color: "#00C2A8", text: "To be the most trusted dental clinic in Tamil Nadu, known for clinical excellence, patient-centered care, and transforming lives one smile at a time." },
              ].map(({ icon: Icon, title, color, text }) => (
                <div key={title} className="glass-card p-8">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                    <Icon className="w-7 h-7" style={{ color }} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-playfair)" }}>{title}</h3>
                  <p className="text-white/60 leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-light py-20 px-4">
          <div className="container-custom">
            <div className="text-center mb-14">
              <h2 className="heading-lg text-dark mb-4">
                Our Core <span style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Values</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="glass-card-light p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-bold text-dark mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-dark py-20 px-4">
          <div className="container-custom max-w-4xl">
            <div className="text-center mb-14">
              <h2 className="heading-lg text-white mb-4">
                Our <span className="text-gradient">Journey</span>
              </h2>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent hidden md:block" />
              <div className="space-y-10">
                {milestones.map((m, i) => (
                  <div key={m.year} className={`flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`md:w-1/2 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}>
                      <div className="glass-card p-6 rounded-2xl inline-block text-left">
                        <div className="text-primary font-bold text-sm mb-1">{m.year}</div>
                        <h3 className="text-white font-bold mb-2">{m.title}</h3>
                        <p className="text-white/50 text-sm">{m.desc}</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs shadow-lg shrink-0 z-10">
                      {i + 1}
                    </div>
                    <div className="md:w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-light py-16 px-4 text-center">
          <div className="container-custom">
            <h2 className="heading-md text-dark mb-4">Ready to Experience the Difference?</h2>
            <p className="text-gray-500 mb-8 max-w-xl mx-auto">Join thousands of happy patients who trust SS Dental Care for all their dental needs.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/appointment" className="btn-primary flex items-center gap-2 text-sm">
                <span className="relative z-10">Book Your Appointment</span>
              </Link>
              <a href="https://wa.me/919003626781?text=Hi%20SS%20Dental%20Care%2C%20I%20would%20like%20to%20know%20more."
                target="_blank" rel="noopener noreferrer"
                className="btn-whatsapp flex items-center gap-2 text-sm">
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
