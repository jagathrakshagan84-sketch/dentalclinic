import Link from "next/link";
import { Home, Phone } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen section-dark flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-gradient mb-6" style={{ fontFamily: "var(--font-playfair)" }}>404</div>
        <h1 className="text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-white/50 text-lg mb-10 max-w-md mx-auto">
          The page you are looking for does not exist. Let us get you back to your smile journey!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary flex items-center gap-2">
            <Home className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Back to Home</span>
          </Link>
          <a href="tel:+919003626781" className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/5 transition-all">
            <Phone className="w-4 h-4" />
            Call Us
          </a>
        </div>
        <div className="mt-16 text-6xl">Tooth emoji</div>
      </div>
    </main>
  );
}
