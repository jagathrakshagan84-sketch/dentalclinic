"use client";
import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const galleryImages = [
  { src: "/images/clinic-treatment-room.jpg", alt: "Modern Treatment Room", category: "clinic" },
  { src: "/images/clinic-signboard.jpg", alt: "SS Dental Care Clinic", category: "clinic" },
  { src: "/images/clinic-exterior.jpg", alt: "Clinic Exterior", category: "clinic" },
  { src: "/images/clinic-new-room.jpg", alt: "New Treatment Room", category: "clinic" },
  { src: "/images/clinic-reception.jpg", alt: "Reception Area", category: "clinic" },
  { src: "/images/teeth-whitening.jpg", alt: "Teeth Whitening Treatment", category: "treatment" },
  { src: "/images/smile-design.jpg", alt: "Smile Transformation", category: "results" },
  { src: "/images/dental-implant.jpg", alt: "Dental Implant Procedure", category: "treatment" },
  { src: "/images/happy-family.jpg", alt: "Happy Patients", category: "patients" },
];

const categories = ["all", "clinic", "treatment", "results", "patients"];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const next = () => setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));

  return (
    <section className="section-dark section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="section-label mb-4">
            <span className="w-8 h-px bg-secondary" />
            Gallery
            <span className="w-8 h-px bg-secondary" />
          </div>
          <h2 className="heading-lg text-white mb-4">
            Our Clinic & <span className="text-gradient">Results</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Take a look at our state-of-the-art facilities and stunning smile transformations.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "text-white/50 border border-white/10 hover:border-primary/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <div
              key={img.src}
              className="relative group cursor-pointer break-inside-avoid rounded-2xl overflow-hidden"
              onClick={() => openLightbox(i)}
            >
              <div className="relative w-full" style={{ paddingBottom: i % 3 === 0 ? "75%" : i % 3 === 1 ? "100%" : "60%" }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
                  <ZoomIn className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-medium text-sm">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all">
            <X className="w-6 h-6" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="relative max-w-4xl max-h-[80vh] w-full" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              width={1200}
              height={800}
              className="object-contain w-full h-full rounded-2xl"
            />
            <p className="text-center text-white/70 mt-4 text-sm">{filtered[lightboxIndex].alt}</p>
          </div>
          <button onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
