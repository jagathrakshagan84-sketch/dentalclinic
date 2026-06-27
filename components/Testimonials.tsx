"use client";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Priya Sundaram",
    location: "Erode, Tamil Nadu",
    rating: 5,
    text: "Dr. Gowtham is amazing! I had severe tooth pain and they treated me immediately with so much care. The clinic is clean, modern, and the staff is so friendly. My root canal was completely painless!",
    treatment: "Root Canal Treatment",
    avatar: "PS",
    color: "#0F62FE",
  },
  {
    name: "Rajesh Kumar",
    location: "Tiruppur, Tamil Nadu",
    rating: 5,
    text: "Best dental experience I've ever had. Got braces here and the transformation is incredible. Dr. Gowtham explains everything clearly and the results speak for themselves. Highly recommend!",
    treatment: "Orthodontic Braces",
    avatar: "RK",
    color: "#00C2A8",
  },
  {
    name: "Meena Devi",
    location: "Coimbatore, Tamil Nadu",
    rating: 5,
    text: "I was scared of dentists my whole life, but SS Dental Care changed that. So gentle and professional. My teeth whitening results are stunning — I can't stop smiling!",
    treatment: "Teeth Whitening",
    avatar: "MD",
    color: "#4CC9F0",
  },
  {
    name: "Suresh Babu",
    location: "Erode, Tamil Nadu",
    rating: 5,
    text: "Got two dental implants done. The procedure was smooth and the implants look and feel exactly like my natural teeth. Very professional team and affordable pricing. 5 stars!",
    treatment: "Dental Implants",
    avatar: "SB",
    color: "#F59E0B",
  },
  {
    name: "Kavitha Rajan",
    location: "Namakkal, Tamil Nadu",
    rating: 5,
    text: "My daughter was terrified of dental visits but the team at SS Dental Care made it so fun and comfortable for her. They are excellent with children. Thank you Dr. Gowtham!",
    treatment: "Pediatric Dentistry",
    avatar: "KR",
    color: "#EC4899",
  },
  {
    name: "Anand Krishnan",
    location: "Salem, Tamil Nadu",
    rating: 5,
    text: "Smile designing at SS Dental Care completely transformed my confidence. The veneers look incredibly natural. Worth every rupee. The entire team is wonderful!",
    treatment: "Smile Designing",
    avatar: "AK",
    color: "#10B981",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-light section-padding">
      <div className="container-custom">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            <span className="w-8 h-px bg-primary/50" />
            Patient Reviews
            <span className="w-8 h-px bg-primary/50" />
          </div>
          <h2 className="heading-lg text-dark mb-4">
            What Our Patients{" "}
            <span style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Say About Us
            </span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Real stories from real patients who trusted us with their smiles.
          </p>
          {/* Stars */}
          <div className="flex justify-center items-center gap-1 mt-4">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
            <span className="ml-2 text-gray-600 font-medium">5.0 — Based on Google Reviews</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card-light p-6 transition-all duration-500 ${i === current ? "border-2 shadow-lg" : ""}`}
              style={{ borderColor: t.color }}
            >
              {/* Quote */}
              <Quote className="w-8 h-8 mb-4 opacity-30" style={{ color: t.color }} />

              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Tag */}
              <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{ background: `${t.color}15`, color: t.color }}>
                {t.treatment}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
                <div className="ml-auto">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#4285F4">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 ${i === current ? "w-6 h-2 bg-primary" : "w-2 h-2 bg-gray-300 hover:bg-primary/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
