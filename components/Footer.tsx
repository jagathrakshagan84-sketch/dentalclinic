import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Heart } from "lucide-react";

const services = [
  "General Dentistry","Cosmetic Dentistry","Dental Implants","Orthodontics",
  "Teeth Whitening","Root Canal","Pediatric Dentistry","Gum Treatment",
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "Book Appointment", href: "/appointment" },
];

export default function Footer() {
  return (
    <footer className="relative bg-dark border-t border-white/10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{ background: "radial-gradient(circle, #0F62FE, transparent)" }} />

      <div className="container-custom relative z-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-16 pb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 2.5 1 4.5 2 6.5.5 1 1 2.5 1 4 0 1.5 1.5 3.5 3 3.5s3-2 3-3.5c0-1.5.5-3 1-4C17 12.5 18 10.5 18 8c0-3.5-2.5-6-6-6z"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-xl font-display">SS Dental Care</div>
                <div className="text-secondary text-xs tracking-widest">CREATING BEAUTIFUL SMILES</div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Premium dental care with cutting-edge technology and a gentle touch.
              Dr. S. Gowtham BDS leads our expert team to give you the smile you deserve.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: "facebook", href: "#" },
                { icon: "instagram", href: "#" },
                { icon: "youtube", href: "#" },
              ].map((s) => (
                <a key={s.icon} href={s.href}
                  className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-all duration-300">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    {s.icon === "facebook" && <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>}
                    {s.icon === "instagram" && <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="#0B1120"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#0B1120" strokeWidth="2"/></> }
                    {s.icon === "youtube" && <><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0B1120"/></> }
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}
                    className="text-white/50 hover:text-secondary text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/services"
                    className="text-white/50 hover:text-secondary text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 group-hover:bg-secondary transition-colors" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-6">Contact Us</h3>
            <div className="space-y-5">
              <div>
                <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">Branch 1 — P K Pudur</p>
                <div className="flex gap-2">
                  <MapPin className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                  <p className="text-white/50 text-sm">Bus Stop, P K Pudur, Kannapalli, Tamil Nadu – 638504</p>
                </div>
              </div>
              <div>
                <p className="text-secondary text-xs font-semibold uppercase tracking-wider mb-2">Branch 2 — Ammapettai</p>
                <div className="flex gap-2">
                  <MapPin className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                  <p className="text-white/50 text-sm">JPGW+J2H, Ammapettai, Tamil Nadu – 638311</p>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-white/30 shrink-0" />
                <a href="tel:+919003626781" className="text-white/50 hover:text-white text-sm transition-colors">+91 90036 26781</a>
              </div>
              <div className="flex gap-2 items-center">
                <Clock className="w-4 h-4 text-white/30 shrink-0" />
                <div>
                  <p className="text-white/50 text-sm">Mon – Sat: 9:30 AM – 8:00 PM</p>
                  <p className="text-white/40 text-xs">Sunday: Appointment Only</p>
                </div>
              </div>
              <a
                href="https://wa.me/919003626781?text=Hi%20SS%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-medium transition-all duration-300 w-full justify-center"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 4px 16px rgba(37,211,102,0.3)" }}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} SS Dental Care. Made with
            <Heart className="w-3 h-3 text-red-400 fill-red-400" />
            in Tamil Nadu
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-white/30 hover:text-white/60 text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-white/30 hover:text-white/60 text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
