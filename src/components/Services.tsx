"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  Palette,
  TrendingUp,
  Code2,
  Megaphone,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Lightning-fast, accessible websites and web apps built with cutting-edge tech — Next.js, TypeScript, and beyond.",
    tags: ["Next.js", "React", "Node.js"],
    color: "#6c63ff",
    gradient: "from-[#6c63ff]/20 to-[#6c63ff]/5",
    border: "border-[#6c63ff]/20 hover:border-[#6c63ff]/50",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Iconic logos, cohesive visual systems, and brand guidelines that make your business instantly recognizable.",
    tags: ["Logo Design", "UI/UX", "Brand Strategy"],
    color: "#ff6584",
    gradient: "from-[#ff6584]/20 to-[#ff6584]/5",
    border: "border-[#ff6584]/20 hover:border-[#ff6584]/50",
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    description:
      "Data-driven campaigns across paid, organic, and social channels that translate into measurable ROI.",
    tags: ["SEO", "Paid Ads", "Email"],
    color: "#43e97b",
    gradient: "from-[#43e97b]/20 to-[#43e97b]/5",
    border: "border-[#43e97b]/20 hover:border-[#43e97b]/50",
  },
  {
    icon: Globe,
    title: "Digital Strategy",
    description:
      "End-to-end roadmaps — from market positioning to technology selection — that keep you ahead of the curve.",
    tags: ["Consulting", "Roadmapping", "Analysis"],
    color: "#f7b731",
    gradient: "from-[#f7b731]/20 to-[#f7b731]/5",
    border: "border-[#f7b731]/20 hover:border-[#f7b731]/50",
  },
  {
    icon: Megaphone,
    title: "Content Creation",
    description:
      "Compelling copy, video production, and social content that tells your story and engages your audience.",
    tags: ["Copywriting", "Video", "Social"],
    color: "#a78bfa",
    gradient: "from-[#a78bfa]/20 to-[#a78bfa]/5",
    border: "border-[#a78bfa]/20 hover:border-[#a78bfa]/50",
  },
  {
    icon: BarChart3,
    title: "Analytics & CRO",
    description:
      "Deep-dive analytics, A/B testing, and conversion rate optimisation that turn visitors into loyal customers.",
    tags: ["Analytics", "A/B Testing", "CRO"],
    color: "#38bdf8",
    gradient: "from-[#38bdf8]/20 to-[#38bdf8]/5",
    border: "border-[#38bdf8]/20 hover:border-[#38bdf8]/50",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative p-7 rounded-2xl card-glass border ${service.border} transition-all duration-300 hover:-translate-y-1 cursor-default`}
    >
      {/* Hover gradient overlay */}
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      <div className="relative">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
          style={{ backgroundColor: `${service.color}18` }}
        >
          <Icon size={22} style={{ color: service.color }} />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>

        {/* Description */}
        <p className="text-[#7070a0] text-sm leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-xs font-medium"
              style={{
                backgroundColor: `${service.color}15`,
                color: service.color,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-32 bg-[#050510] relative overflow-hidden w-full">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[#6c63ff]/40 to-transparent" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/20 text-[#9d97ff] text-sm font-medium mb-5">
            What We Do
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5">
            Services Built for{" "}
            <span className="gradient-text">Scale</span>
          </h2>
          <p className="text-[#7070a0] text-lg max-w-2xl mx-auto">
            From initial concept to live product, we offer everything a modern
            digital business needs to stand out and succeed.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
