"use client";
/* eslint-disable */
import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";
import {
  FiSend,
  FiCheckCircle,
  FiMail,
  FiUser,
  FiMessageSquare,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";
import { email as contactEmail } from "../../../../public/dt";
import dynamic from "next/dynamic";

// Dynamically import the map component with no SSR
const IranMap = dynamic(() => import("@/components/IranMap"), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[300px] md:h-[400px] bg-[var(--bg-70)]/50 rounded-xl overflow-hidden flex items-center justify-center">
      <div className="text-sm opacity-50">Loading map...</div>
    </div>
  ),
});

// Cities list for the selection buttons
const cities = [
  { name: "Tehran" },
  { name: "Isfahan" },
  { name: "Shiraz" },
  { name: "Tabriz" },
  { name: "Mashhad" },
  { name: "Ahvaz" },
  { name: "Kermanshah" },
  { name: "Rasht" },
  { name: "Yazd" },
  { name: "Qom" },
];

export default function ContactPage() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCitySelect = (cityName: string) => {
    setSelectedCity(cityName);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending email
    setTimeout(() => {
      setIsSent(true);
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
      setSelectedCity("");
      setTimeout(() => setIsSent(false), 3000);
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="bg-[var(--bg-70)] backdrop-blur-3xl w-full rounded-2xl container p-2 flex flex-col gap-10 py-10">
      {/* Header */}
      <div className="flex flex-col items-center text-center md:px-10 px-5">
        <div className="inline-flex p-3 rounded-full bg-[var(--bg-50)]/50 backdrop-blur-sm mb-4">
          <HiOutlineSparkles className="w-6 h-6 text-[var(--foreground)]/70" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Let's Create Something Amazing
        </h1>
        <p className="opacity-70 max-w-md">
          Have a project in mind? I'd love to hear about it. Send me a message
          and let's bring your ideas to life.
        </p>
      </div>

      {/* Iran Map Section */}
      <div className="md:px-10 px-5">
        <div className="bg-[var(--bg-50)]/30 relative backdrop-blur-sm rounded-2xl p-5">
          {/* <h3 className="text-lg  bg-gray-200 rounded-sm w-fit p-2 font-semibold mb-4 flex items-center gap-2">
            <span>🇮🇷</span>
            Select Your City
          </h3> */}

          <IranMap
            selectedCity={selectedCity}
            onCitySelect={handleCitySelect}
          />

          {/* City Selection Grid */}
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {cities.map((city) => (
                <button
                  key={city.name}
                  onClick={() => handleCitySelect(city.name)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedCity === city.name
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                      : "bg-[var(--bg-50)]/30 hover:bg-[var(--bg-50)]/50 backdrop-blur-sm"
                  }`}>
                  {city.name}
                </button>
              ))}
            </div>
          </div>

          {/* Selected City Display */}
          {selectedCity && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full">
              <span className="text-sm">Selected: {selectedCity}</span>
              <button
                onClick={() => setSelectedCity("")}
                className="text-xs opacity-60 hover:opacity-100">
                ✕
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Rest of your form - unchanged */}
      <div className="flex flex-col md:flex-row gap-6 md:px-10 px-5">
        {/* Contact Info */}
        <div className="w-full md:w-1/3 space-y-4">
          <div className="bg-[var(--bg-50)]/30 backdrop-blur-sm rounded-2xl p-5">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <FiMail className="w-5 h-5" />
              Direct Email
            </h3>
            <div className="flex items-center gap-2">
              <span className="opacity-80 text-sm break-all">
                {contactEmail}
              </span>
            </div>
          </div>

          <div className="bg-[var(--bg-50)]/30 backdrop-blur-sm rounded-2xl p-5">
            <h3 className="text-lg font-semibold mb-3">Why work with me?</h3>
            <ul className="space-y-2">
              {[
                "🚀 Full-stack expertise",
                "⚡ Fast and responsive",
                "🎨 Modern UI/UX design",
                "🤝 Collaborative approach",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 opacity-70 text-sm">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form */}
        <div className="w-full md:w-2/3">
          <div className="bg-[var(--bg-50)]/30 backdrop-blur-sm rounded-2xl p-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="flex items-center gap-2 text-sm opacity-70">
                  <FiUser className="w-4 h-4" />
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-[var(--bg-70)]/50 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--foreground)]/20 transition-all placeholder:opacity-30"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center gap-2 text-sm opacity-70">
                  <FiMail className="w-4 h-4" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 bg-[var(--bg-70)]/50 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--foreground)]/20 transition-all placeholder:opacity-30"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center gap-2 text-sm opacity-70">
                  <FiMessageSquare className="w-4 h-4" />
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 bg-[var(--bg-70)]/50 backdrop-blur-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--foreground)]/20 transition-all resize-none placeholder:opacity-30"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="relative shadow w-full py-3 bg-[var(--bg-50)]/50 hover:bg-[var(--bg-50)]/70 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-[var(--foreground)]/30 border-t-[var(--foreground)] rounded-full animate-spin" />
                ) : (
                  <>
                    <FiSend className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 transition-all duration-500 ${
          isSent
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}>
        <div className="bg-green-500/90 backdrop-blur-sm text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg">
          <FiCheckCircle className="w-5 h-5" />
          <span>Message sent successfully!</span>
        </div>
      </div>
    </div>
  );
}
