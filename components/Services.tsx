"use client";
import Link from "next/link";
import {
  Stethoscope, Sparkles, Smile, AlignCenter, Zap, 
  Baby, AlertTriangle, Layers, Shield, ArrowRight
} from "lucide-react";

const services = [
  {
    icon: "🦷",
    title: "General Dentistry",
    description: "Comprehensive dental check-ups, fillings, extractions and preventive care for the whole family.",
    href: "/services/general-dentistry",
    color: "#0F62FE",
  },
  {
    icon: "✨",
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and aesthetic treatments designed to perfection.",
    href: "/services/cosmetic-dentistry",
    color: "#00C2A8",
  },
  {
    icon: "🔩",
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look, feel, and function like natural teeth.",
    href: "/services/dental-implants",
    color: "#4CC9F0",
  },
  {
    icon: "😁",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brilliantly bright smile in just one visit.",
    href: "/services/teeth-whitening",
    color: "#F59E0B",
  },
  {
    icon: "🔧",
    title: "Root Canal Treatment",
    description: "Painless, precise root canal therapy to save your natural tooth and eliminate infection.",
    href: "/services/root-canal",
    color: "#EF4444",
  },
  {
    icon: "📐",
    title: "Orthodontics & Braces",
    description: "Metal braces, clear aligners, and retainers to achieve the perfectly aligned smile.",
    href: "/services/orthodontics",
    color: "#8B5CF6",
  },
  {
    icon: "👶",
    title: "Pediatric Dentistry",
    description: "Gentle, fun dental care specially designed for children with a child-friendly approach.",
    href: "/services/pediatric-dentistry",
    color: "#EC4899",
  },
  {
    icon: "💎",
    title: "Smile Designing",
    description: "Complete smile makeover combining multiple treatments for a Hollywood-level smile.",
    href: "/services/smile-designing",
    color: "#10B981",
  },
  {
    icon: "🛡️",
    title: "Gum Treatment",
    description: "Advanced periodontal treatments to protect and restore your gum health effectively.",
    href: "/services/gum-treatment",
    color: "#06B6D4",
  },
];

export default function Services() {
  return (
    <section className="section-dark section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label mb-4">
            <span className="w-8 h-px bg-secondary" />
            Our Services
            <span className="w-8 h-px bg-secondary" />
          </div>
          <h2 className="heading-lg text-white mb-4">
            Complete Dental{" "}
            <span className="text-gradient">Care Solutions</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            From routine check-ups to advanced cosmetic procedures — we provide world-class
            dental care using the latest technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Link
              key={service.title}
              href={service.href}
              className="service-card group block"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${service.color}20`, border: `1px solid ${service.color}40` }}>
                {service.icon}
              </div>

              {/* Gradient line */}
              <div className="h-px w-12 mb-4 transition-all duration-300 group-hover:w-20"
                style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }} />

              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-gradient transition-all duration-300">
                {service.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                {service.description}
              </p>

              <div className="flex items-center gap-1 text-xs font-semibold transition-all duration-300"
                style={{ color: service.color }}>
                Learn More
                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${service.color}15, transparent 70%)` }} />
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white border border-primary/30 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300">
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
