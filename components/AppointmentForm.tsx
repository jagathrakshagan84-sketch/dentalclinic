"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Calendar, Phone, User, Mail, MapPin, Clock, MessageSquare, CheckCircle } from "lucide-react";

type FormData = {
  name: string;
  phone: string;
  email: string;
  branch: string;
  date: string;
  time: string;
  treatment: string;
  message: string;
};

const branches = ["P K Pudur — Kannapalli (638504)", "Ammapettai (638311)"];
const treatments = [
  "General Check-up","Teeth Cleaning","Teeth Whitening","Root Canal Treatment",
  "Dental Implants","Braces / Orthodontics","Clear Aligners","Smile Designing",
  "Dental Veneers","Crowns & Bridges","Pediatric Dentistry","Wisdom Tooth Removal",
  "Gum Treatment","Emergency Care","Other",
];
const timeSlots = ["9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM"];

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    // Build WhatsApp message
    const msg = `Hi SS Dental Care! I'd like to book an appointment.\n\n👤 Name: ${data.name}\n📱 Phone: ${data.phone}\n📧 Email: ${data.email || "N/A"}\n📍 Branch: ${data.branch}\n📅 Date: ${data.date}\n⏰ Time: ${data.time}\n🦷 Treatment: ${data.treatment}\n💬 Message: ${data.message || "N/A"}`;
    const waUrl = `https://wa.me/919003626781?text=${encodeURIComponent(msg)}`;
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      window.open(waUrl, "_blank");
    }, 800);
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-dark mb-2">Appointment Request Sent!</h3>
        <p className="text-gray-500 mb-6">We've opened WhatsApp with your details. Please send the message to confirm your appointment.</p>
        <button onClick={() => { setSubmitted(false); reset(); }}
          className="btn-primary text-sm flex items-center gap-2 mx-auto">
          <span className="relative z-10">Book Another</span>
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <User className="inline w-3.5 h-3.5 mr-1" />Full Name *
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            className="form-input"
            placeholder="Your full name"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <Phone className="inline w-3.5 h-3.5 mr-1" />Phone Number *
          </label>
          <input
            {...register("phone", { required: "Phone is required", pattern: { value: /^[6-9]\d{9}$/, message: "Enter valid 10-digit number" } })}
            className="form-input"
            placeholder="+91 XXXXX XXXXX"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <Mail className="inline w-3.5 h-3.5 mr-1" />Email (Optional)
          </label>
          <input
            {...register("email", { pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter valid email" } })}
            className="form-input"
            placeholder="your@email.com"
          />
        </div>

        {/* Branch */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <MapPin className="inline w-3.5 h-3.5 mr-1" />Preferred Branch *
          </label>
          <select {...register("branch", { required: "Please select a branch" })} className="form-input">
            <option value="">Select branch</option>
            {branches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          {errors.branch && <p className="text-red-500 text-xs mt-1">{errors.branch.message}</p>}
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <Calendar className="inline w-3.5 h-3.5 mr-1" />Preferred Date *
          </label>
          <input
            type="date"
            {...register("date", { required: "Date is required" })}
            min={new Date().toISOString().split("T")[0]}
            className="form-input"
          />
          {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <Clock className="inline w-3.5 h-3.5 mr-1" />Preferred Time *
          </label>
          <select {...register("time", { required: "Please select time" })} className="form-input">
            <option value="">Select time</option>
            {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
        </div>
      </div>

      {/* Treatment */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Treatment Needed *</label>
        <select {...register("treatment", { required: "Please select treatment" })} className="form-input">
          <option value="">Select treatment</option>
          {treatments.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.treatment && <p className="text-red-500 text-xs mt-1">{errors.treatment.message}</p>}
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          <MessageSquare className="inline w-3.5 h-3.5 mr-1" />Additional Notes
        </label>
        <textarea
          {...register("message")}
          className="form-input resize-none"
          rows={3}
          placeholder="Any special requirements or concerns..."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-whatsapp w-full flex items-center justify-center gap-2 text-base py-4 disabled:opacity-70"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        {submitting ? "Opening WhatsApp..." : "Book via WhatsApp"}
      </button>
      <p className="text-center text-xs text-gray-400">
        Your details will be sent via WhatsApp to confirm your appointment instantly.
      </p>
    </form>
  );
}
