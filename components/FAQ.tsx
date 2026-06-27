"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Does SS Dental Care accept walk-in patients?", a: "Yes! We welcome walk-in patients during our working hours (Mon–Sat, 9:30 AM to 8:00 PM). However, we recommend booking an appointment via WhatsApp or call to minimize your waiting time." },
  { q: "Is teeth whitening safe?", a: "Absolutely! Our professional teeth whitening uses clinically-approved agents that are completely safe under Dr. Gowtham's supervision. The process is quick, painless, and gives you dramatically brighter results in just one session." },
  { q: "How long does a dental implant procedure take?", a: "The implant procedure itself takes 45–60 minutes per tooth. However, the full healing and crown placement process typically spans 3–6 months. Dr. Gowtham will give you a complete timeline during consultation." },
  { q: "Is root canal treatment painful?", a: "Modern root canal treatment is virtually painless! We use advanced anesthesia techniques to ensure you feel comfortable throughout the procedure. Most patients are surprised by how easy the experience is." },
  { q: "Do you treat children at SS Dental Care?", a: "Yes! Our pediatric dentistry is specially designed for children of all ages. Our team uses fun, gentle techniques to make dental visits enjoyable for kids, helping them build positive dental habits for life." },
  { q: "What are the clinic working hours?", a: "Monday to Saturday: 9:30 AM – 8:00 PM. Sunday: By appointment only. Emergency cases are given priority. Contact us at +91 90036 26781 for emergency dental care." },
  { q: "How much does teeth whitening cost?", a: "Treatment costs vary based on the specific procedure and complexity. We offer very competitive pricing. Please call or WhatsApp us at +91 90036 26781 for a detailed price list or book a free consultation." },
  { q: "Do you offer EMI or payment plans?", a: "Yes! We understand dental care is an investment. We offer flexible payment options and can discuss installment plans for major treatments. Please inquire during your appointment." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-light section-padding">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary mb-4">
            <span className="w-8 h-px bg-primary/50" />
            FAQ
            <span className="w-8 h-px bg-primary/50" />
          </div>
          <h2 className="heading-lg text-dark mb-4">
            Frequently Asked{" "}
            <span style={{ background: "linear-gradient(135deg, #0F62FE, #00C2A8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Questions
            </span>
          </h2>
          <p className="text-gray-500 text-lg">
            Everything you need to know before your visit to SS Dental Care.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border overflow-hidden transition-all duration-300"
              style={{ borderColor: open === i ? "rgba(15,98,254,0.3)" : "rgba(0,0,0,0.08)", background: open === i ? "rgba(15,98,254,0.03)" : "white" }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-semibold text-sm transition-colors duration-200 pr-4 ${open === i ? "text-primary" : "text-dark"}`}>
                  {faq.q}
                </span>
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 ${open === i ? "rotate-180 text-primary" : "text-gray-400"}`} />
              </button>
              <div
                className="overflow-hidden transition-all duration-400"
                style={{ maxHeight: open === i ? "300px" : "0", opacity: open === i ? 1 : 0 }}
              >
                <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
