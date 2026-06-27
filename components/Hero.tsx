"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Calendar, ChevronDown, Star, Shield, Award } from "lucide-react";

const stats = [
  { value: "5000+", label: "Happy Patients", icon: "😊" },
  { value: "10+", label: "Years Experience", icon: "🏆" },
  { value: "15+", label: "Treatments", icon: "🦷" },
  { value: "2", label: "Clinic Branches", icon: "📍" },
];

const floatingItems = [
  { icon: "🦷", label: "Root Canal", top: "20%", left: "5%", delay: "0s" },
  { icon: "✨", label: "Whitening", top: "60%", left: "3%", delay: "1.5s" },
  { icon: "😁", label: "Implants", top: "30%", right: "5%", delay: "0.8s" },
  { icon: "🔬", label: "Orthodontics", top: "65%", right: "4%", delay: "2s" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden section-dark">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 80% at 50% -20%, rgba(15,98,254,0.25) 0%, transparent 70%)" }} />
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 60% at 80% 80%, rgba(0,194,168,0.12) 0%, transparent 60%)" }} />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 animate-float"
          style={{ background: "radial-gradient(circle, #0F62FE, transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10 animate-float-delay"
          style={{ background: "radial-gradient(circle, #00C2A8, transparent)" }} />
      </div>

      {/* Floating dental icons */}
      {floatingItems.map((item) => (
        <div
          key={item.label}
          className="absolute hidden lg:flex flex-col items-center gap-1"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animation: `float 5s ease-in-out infinite`,
            animationDelay: item.delay,
          }}
        >
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.15)" }}>
            {item.icon}
          </div>
          <span className="text-white/50 text-xs font-medium">{item.label}</span>
        </div>
      ))}

      <div className="container-custom relative z-10 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: "rgba(15,98,254,0.15)", border: "1px solid rgba(15,98,254,0.3)" }}>
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-secondary text-sm font-medium">Government Registered Dental Clinic</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}>
              Healthy Smiles{" "}
              <span className="text-gradient">Begin Here</span>
            </h1>

            <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              Professional Dental Care for Your Entire Family. Expert treatments by{" "}
              <span className="text-white font-semibold">Dr. S. Gowtham BDS</span> using
              the latest technology at two convenient locations in Tamil Nadu.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/appointment" className="btn-primary text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Book Appointment</span>
              </Link>
              <a
                href="https://wa.me/919003626781?text=Hi%20SS%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank" rel="noopener noreferrer"
                className="btn-whatsapp text-base flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
              <a href="tel:+919003626781" className="btn-secondary text-base flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Shield, text: "BDS Certified" },
                { icon: Award, text: "Govt. Registered" },
                { icon: Star, text: "5★ Rated Clinic" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                  <Icon className="w-3.5 h-3.5 text-secondary" />
                  <span className="text-white/70 text-xs font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Clinic Image + floating cards */}
          <div className="relative">
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.1)", aspectRatio: "4/3" }}>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/10 mix-blend-overlay z-10" />
              <Image
                src="/images/clinic-treatment-room.jpg"
                alt="SS Dental Care - Modern Treatment Room"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating stat cards */}
            <div className="absolute -bottom-6 -left-6 px-5 py-4 rounded-2xl shadow-2xl"
              style={{ background: "rgba(11,17,32,0.9)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.15)" }}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xl">😁</div>
                <div>
                  <div className="text-white font-bold text-2xl leading-none">5000+</div>
                  <div className="text-white/50 text-sm mt-0.5">Happy Patients</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 px-5 py-4 rounded-2xl shadow-2xl"
              style={{ background: "rgba(11,17,32,0.9)", backdropFilter: "blur(20px)", border: "1px solid rgba(15,98,254,0.3)" }}>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">5.0 Rating</div>
                  <div className="text-white/50 text-xs">Google Reviews</div>
                </div>
              </div>
            </div>

            {/* Doctor badge */}
            <div className="absolute bottom-8 right-0 translate-x-1/4 px-4 py-3 rounded-2xl shadow-2xl"
              style={{ background: "rgba(0,194,168,0.15)", backdropFilter: "blur(20px)", border: "1px solid rgba(0,194,168,0.4)" }}>
              <div className="text-secondary font-semibold text-sm">Dr. S. Gowtham</div>
              <div className="text-white/60 text-xs">BDS — Chief Dental Surgeon</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-1"
                style={{ fontFamily: "var(--font-playfair)" }}>{stat.value}</div>
              <div className="text-white/50 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 text-white/40" />
      </div>
    </section>
  );
}
