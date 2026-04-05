"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jordan Reeves",
    role: "CEO, NovaPay",
    quote:
      "DAB didn't just build a product — they fundamentally changed how we think about our digital presence. The team was always a step ahead, anticipating problems before they arose. Exceptional work, exceptional people.",
    rating: 5,
    initials: "JR",
    gradient: "from-[#6c63ff] to-[#8b5cf6]",
  },
  {
    name: "Amara Diallo",
    role: "Head of Brand, Verdant",
    quote:
      "Working with DAB felt like having a co-founder who specialised in brand and design. They understood our mission deeply and translated it into a visual identity that is genuinely beautiful.",
    rating: 5,
    initials: "AD",
    gradient: "from-[#ff6584] to-[#f7b731]",
  },
  {
    name: "Tom Hargreaves",
    role: "CMO, Luminary SaaS",
    quote:
      "The growth results were staggering — 3.2× MRR in under six months. But beyond the numbers, DAB brought strategic clarity to a team that was spinning its wheels. Couldn't recommend them more.",
    rating: 5,
    initials: "TH",
    gradient: "from-[#43e97b] to-[#38bdf8]",
  },
  {
    name: "Yuki Tanaka",
    role: "Founder, Arcus Studio",
    quote:
      "The website they built won an Awwwards nomination in its first week. Our client acquisition has since tripled. DAB is the real deal — they care, they execute, and they deliver.",
    rating: 5,
    initials: "YT",
    gradient: "from-[#a78bfa] to-[#6c63ff]",
  },
  {
    name: "Fatima Al-Assad",
    role: "Product Lead, Pulse Health",
    quote:
      "The team shipped a polished, fully tested React Native app in just 12 weeks. Communication was flawless throughout. I've worked with a lot of agencies — DAB is a cut above.",
    rating: 5,
    initials: "FA",
    gradient: "from-[#38bdf8] to-[#43e97b]",
  },
];

const logos = [
  "NovaPay", "Verdant", "Luminary", "Arcus", "Drift", "Pulse",
  "Helix", "Orbit", "Tempo", "Nexus",
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-32 bg-[#050510] relative overflow-hidden w-full">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-60 bg-[#6c63ff] rounded-full opacity-[0.06] blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/20 text-[#9d97ff] text-sm font-medium mb-5">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5">
            Words From{" "}
            <span className="gradient-text">Our Clients</span>
          </h2>
        </motion.div>

        {/* Testimonial card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative p-8 md:p-12 rounded-3xl card-glass border border-[#6c63ff]/10 overflow-hidden">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote size={80} className="text-[#6c63ff]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-[#f7b731] fill-[#f7b731]" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-bold">{t.name}</div>
                    <div className="text-[#6060a0] text-sm">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-[#8080b0] hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    i === current
                      ? "w-8 h-2 bg-[#6c63ff]"
                      : "w-2 h-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-[#8080b0] hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Logo marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-[#4040708] text-sm text-[#5050a0] mb-6 uppercase tracking-widest font-medium">
            Trusted by 50+ innovative brands
          </p>
          <div className="relative overflow-hidden">
            <div
              className="flex gap-12 items-center"
              style={{
                animation: "marquee 20s linear infinite",
                width: "max-content",
              }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <span
                  key={i}
                  className="text-[#4040a0] font-bold text-lg tracking-wide whitespace-nowrap hover:text-[#8080c0] transition-colors"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
