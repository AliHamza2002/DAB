"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const categories = ["All", "Web Dev", "Branding", "Marketing"];

const projects = [
  {
    id: 1,
    title: "NovaPay — FinTech Platform",
    category: "Web Dev",
    description:
      "A modern payment infrastructure dashboard serving 500K+ monthly active users with real-time analytics.",
    tags: ["Next.js", "TypeScript", "Stripe"],
    accent: "#6c63ff",
    cols: "md:col-span-2",
    mockType: "dashboard",
  },
  {
    id: 2,
    title: "Verdant — Eco Brand",
    category: "Branding",
    description:
      "Full identity system — logo, typography, and product packaging for a sustainable lifestyle company.",
    tags: ["Identity", "Packaging", "Guidelines"],
    accent: "#43e97b",
    cols: "md:col-span-1",
    mockType: "brand",
  },
  {
    id: 3,
    title: "Luminary — SaaS Marketing",
    category: "Marketing",
    description:
      "360° growth campaign that increased MRR by 3.2× in 6 months through paid search and viral content.",
    tags: ["SEO", "Paid Ads", "Content"],
    accent: "#f7b731",
    cols: "md:col-span-1",
    mockType: "marketing",
  },
  {
    id: 4,
    title: "Arcus — Architecture Studio",
    category: "Web Dev",
    description:
      "Award-winning portfolio site with immersive 3D transitions for a leading architectural firm.",
    tags: ["Three.js", "GSAP", "Sanity CMS"],
    accent: "#ff6584",
    cols: "md:col-span-2",
    mockType: "portfolio",
  },
  {
    id: 5,
    title: "Drift — Sports Apparel",
    category: "Branding",
    description:
      "Bold athletic identity built on energy and movement, deployed across digital and physical touchpoints.",
    tags: ["Logo", "Motion", "Retail"],
    accent: "#38bdf8",
    cols: "md:col-span-1",
    mockType: "apparel",
  },
  {
    id: 6,
    title: "Pulse — Health App",
    category: "Web Dev",
    description:
      "Wellness tracking app with personalised AI insights, shipped to iOS & Android in 12 weeks.",
    tags: ["React Native", "AI", "UX"],
    accent: "#a78bfa",
    cols: "md:col-span-1",
    mockType: "app",
  },
];

function MockScreen({
  type,
  accent,
}: {
  type: string;
  accent: string;
}) {
  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")` }}
      />
      
      {type === "dashboard" && (
        <div className="w-full h-full p-4 flex flex-col gap-3">
          <div className="flex gap-3 mb-1">
            {[1,2,3].map(i => (
              <div key={i} className="flex-1 rounded-lg p-3" style={{ background: `${accent}18` }}>
                <div className="w-10 h-1.5 rounded mb-2" style={{ background: accent, opacity: 0.5 }} />
                <div className="w-16 h-4 rounded font-black text-xs flex items-center" style={{ color: accent }}>
                  {["$48K","2.1M","98.2%"][i-1]}
                </div>
              </div>
            ))}
          </div>
          <div className="flex-1 rounded-lg p-3" style={{ background: `${accent}10` }}>
            <div className="flex items-end gap-1 h-full pb-1">
              {[40,65,45,80,55,90,70,85,60,95,75,88].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `${accent}${i === 11 ? 'ff' : '55'}` }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {type === "brand" && (
        <div className="flex flex-col items-center gap-4 p-6">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black" style={{ background: `linear-gradient(135deg, ${accent}40, ${accent}20)`, color: accent, border: `1px solid ${accent}30` }}>V</div>
          <div className="flex gap-2 flex-wrap justify-center">
            {[accent, `${accent}80`, "#ffffff15", "#ffffff08"].map((c, i) => (
              <div key={i} className="w-8 h-8 rounded-full" style={{ background: c, border: "1px solid #ffffff10" }} />
            ))}
          </div>
          <div className="space-y-1 w-full">
            <div className="h-2 rounded w-full" style={{ background: `${accent}30` }} />
            <div className="h-2 rounded w-3/4" style={{ background: `${accent}20` }} />
            <div className="h-2 rounded w-1/2" style={{ background: `${accent}15` }} />
          </div>
        </div>
      )}

      {type === "marketing" && (
        <div className="w-full h-full p-4 flex flex-col gap-2">
          {[["Organic", 78], ["Paid", 92], ["Social", 61], ["Email", 85]].map(([label, val]) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-[10px] w-12 text-right" style={{ color: `${accent}aa` }}>{label}</span>
              <div className="flex-1 h-2 rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${val}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${accent}, ${accent}80)` }}
                />
              </div>
              <span className="text-[10px]" style={{ color: accent }}>{val}%</span>
            </div>
          ))}
          <div className="mt-auto grid grid-cols-2 gap-2">
            <div className="rounded-lg p-2" style={{ background: `${accent}15` }}>
              <div className="text-base font-black" style={{ color: accent }}>3.2×</div>
              <div className="text-[9px] text-white/40">MRR Growth</div>
            </div>
            <div className="rounded-lg p-2" style={{ background: `${accent}15` }}>
              <div className="text-base font-black" style={{ color: accent }}>6mo</div>
              <div className="text-[9px] text-white/40">Timeline</div>
            </div>
          </div>
        </div>
      )}

      {(type === "portfolio" || type === "apparel") && (
        <div className="w-full h-full p-4 flex flex-col gap-2">
          <div className="flex-1 rounded-xl" style={{ background: `linear-gradient(135deg, ${accent}20, ${accent}08)`, border: `1px solid ${accent}15` }}>
            <div className="h-full flex items-center justify-center">
              <div className="text-4xl font-black opacity-20" style={{ color: accent }}>
                {type === "apparel" ? "D" : "A"}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {[1,2,3].map(i => (
              <div key={i} className="flex-1 h-10 rounded-lg" style={{ background: `${accent}${i === 1 ? "25" : "10"}`, border: `1px solid ${accent}15` }} />
            ))}
          </div>
        </div>
      )}

      {type === "app" && (
        <div className="flex items-center justify-center h-full">
          <div className="w-28 h-48 rounded-3xl border-2 flex flex-col overflow-hidden" style={{ borderColor: `${accent}40`, background: `${accent}08` }}>
            <div className="h-8 flex items-center justify-center border-b" style={{ borderColor: `${accent}20` }}>
              <div className="w-12 h-1 rounded-full" style={{ background: `${accent}40` }} />
            </div>
            <div className="flex-1 p-3 flex flex-col gap-2">
              <div className="w-full h-16 rounded-xl" style={{ background: `linear-gradient(135deg, ${accent}30, ${accent}10)` }} />
              {[80, 60, 75].map((v, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full" style={{ background: `${accent}${i === 0 ? "ff" : "50"}` }} />
                  <div className="flex-1 h-1.5 rounded-full bg-white/5">
                    <div className="h-full rounded-full" style={{ width: `${v}%`, background: accent }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.09 }}
      className={`group relative rounded-2xl overflow-hidden bg-[#0d0d20]/80 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1`}
      style={{ minHeight: "280px" }}
    >
      {/* Mock visual area */}
      <div
        className="relative h-44 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.accent}12 0%, ${project.accent}05 100%)`,
          borderBottom: `1px solid ${project.accent}15`,
        }}
      >
        <MockScreen type={project.mockType} accent={project.accent} />
        {/* Arrow button */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: `${project.accent}25`, border: `1px solid ${project.accent}40` }}
          >
            <ArrowUpRight size={14} style={{ color: project.accent }} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-[#e0e0ff] transition-colors">
            {project.title}
          </h3>
          <span
            className="text-xs font-medium px-2.5 py-1 rounded-lg flex-shrink-0"
            style={{ background: `${project.accent}18`, color: project.accent }}
          >
            {project.category}
          </span>
        </div>
        <p className="text-[#6060a0] text-sm mb-4 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-[#8080b0]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const [active, setActive] = useState("All");
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="py-32 bg-[#06060f] relative overflow-hidden w-full">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "linear-gradient(rgba(108,99,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/20 text-[#9d97ff] text-sm font-medium mb-5">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5">
            Projects That{" "}
            <span className="gradient-text">Speak Loud</span>
          </h2>
          <p className="text-[#7070a0] text-lg max-w-2xl mx-auto">
            A curated selection of projects where strategy, design, and
            technology converged to produce real results.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                active === cat
                  ? "bg-[#6c63ff] text-white shadow-lg shadow-[#6c63ff]/30"
                  : "bg-white/5 text-[#8080b0] hover:bg-white/10 hover:text-white border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
