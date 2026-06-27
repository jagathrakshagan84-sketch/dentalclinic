"use client";
import Image from "next/image";
import Link from "next/link";
import { Phone, Calendar, Award, Users, Microscope, Clock } from "lucide-react";

const whyUs = [
  { icon: Award, title: "Expert Doctor", desc: "Dr. S. Gowtham BDS — Govt. Registered Dental Surgeon with 10+ years experience" },
  { icon: Microscope, title: "Modern Equipment", desc: "Latest dental technology for precise, comfortable, and effective treatments" },
  { icon: Users, title: "5000+ Patients", desc: "Trusted by thousands of families across Tamil Nadu for all dental needs" },
  { icon: Clock, title: "Flexible Hours", desc: "Monday to Saturday 9:30 AM – 8:00 PM, Sunday by appointment only" },
];

export default function Doctor() {
  return (
    <section className="section-light section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Doctor Image */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              {/* Decorative background */}
              <div className="absolute -inset-4 rounded-3xl opacity-20"
                style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)" }} />

              {/* Doctor image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl"
                style={{ border: "3px solid rgba(15,98,254,0.2)", aspectRatio: "3/4" }}>
                <Image
                  src="/images/doctor-gowtham.jpg"
                  alt="Dr. S. Gowtham BDS — Chief Dental Surgeon at SS Dental Care"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
              </div>

              {/* Credentials badge */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-72 px-6 py-4 rounded-2xl shadow-2xl text-center"
                style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)" }}>
                <p className="text-white font-bold text-lg">Dr. S. Gowtham</p>
                <p className="text-white/80 text-sm">BDS — Chief Dental Surgeon</p>
                <p className="text-white/60 text-xs mt-1">Reg. No: 26877 | Govt. Registered</p>
              </div>

              {/* Experience badge */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full shadow-xl flex flex-col items-center justify-center"
                style={{ background: "linear-gradient(135deg, #0B1120, #0F1E3D)", border: "2px solid rgba(15,98,254,0.4)" }}>
                <span className="text-primary text-2xl font-bold">10+</span>
                <span className="text-white/60 text-xs leading-tight text-center">Years Exp.</span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary mb-4">
              <span className="w-8 h-px bg-primary/50" />
              Meet Our Doctor
            </div>
            <h2 className="heading-lg text-dark mb-6">
              Expert Care by{" "}
              <span style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Dr. S. Gowtham
              </span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              Dr. S. Gowtham BDS is a Government Registered Dental Surgeon with over a decade of experience
              in general and cosmetic dentistry. He founded SS Dental Care with a vision to bring
              world-class dental care to Tamil Nadu at affordable prices.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              His gentle approach and dedication to patient comfort have earned him the trust of
              thousands of families. From routine check-ups to complex smile transformations,
              Dr. Gowtham handles every case with precision and care.
            </p>

            {/* Why Choose Us grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3 p-4 rounded-xl"
                  style={{ background: "rgba(15,98,254,0.05)", border: "1px solid rgba(15,98,254,0.1)" }}>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm">{title}</p>
                    <p className="text-gray-400 text-xs leading-relaxed mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/appointment" className="btn-primary flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Book Consultation</span>
              </Link>
              <a href="tel:+919003626781" className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-white transition-all duration-300">
                <Phone className="w-4 h-4" />
                Call Doctor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
