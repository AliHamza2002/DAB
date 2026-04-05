"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, Zap, Heart, Target } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Speed Without Compromise",
    description: "We move fast and ship quality work — our average project timeline is 40% shorter than industry standard.",
  },
  {
    icon: Target,
    title: "Results-Obsessed",
    description: "Every pixel, every line of code, every campaign is tied to a clear business outcome.",
  },
  {
    icon: Heart,
    title: "Long-term Partnerships",
    description: "We don't disappear after launch. 85% of our clients continue working with us beyond the initial project.",
  },
  {
    icon: CheckCircle2,
    title: "Transparent Process",
    description: "No surprises. You get a dedicated Slack channel, weekly reports, and clear milestone tracking.",
  },
];

const milestones = [
  { year: "2016", event: "DAB Founded in London with a team of 3" },
  { year: "2018", event: "Expanded to New York — first Fortune 500 client" },
  { year: "2020", event: "Launched DAB Labs, our in-house R&D division" },
  { year: "2022", event: "Opened offices in Dubai & Singapore" },
  { year: "2024", event: "150+ projects delivered across 30+ countries" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-32 bg-[#050510] relative overflow-hidden w-full">
      {/* Decorative blob */}
      <div className="absolute -left-40 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#6c63ff] rounded-full opacity-[0.05] blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left column — text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/20 text-[#9d97ff] text-sm font-medium mb-6">
              About DAB
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
              We Don&apos;t Just Build.
              <br />
              <span className="gradient-text">We Transform.</span>
            </h2>
            <p className="text-[#7070a0] text-lg leading-relaxed mb-6">
              DAB — Design, Architecture, Build — was born from a simple belief:
              that great digital work requires equal parts creativity, technical
              rigour, and business acumen.
            </p>
            <p className="text-[#6060a0] leading-relaxed mb-10">
              Since 2016, we&apos;ve helped startups, scale-ups, and established
              enterprises across every industry redefine their digital presence.
              Our multidisciplinary team of 40+ spans designers, engineers,
              strategists, and marketers — all under one roof, all rowing in the
              same direction.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="p-4 rounded-xl card-glass"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#6c63ff]/15 flex items-center justify-center mb-3">
                      <Icon size={16} className="text-[#6c63ff]" />
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1.5">{v.title}</h4>
                    <p className="text-[#6060a0] text-xs leading-relaxed">{v.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right column — timeline */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            {/* Decorative visual blob */}
            <div className="relative mb-10 p-8 rounded-3xl card-glass overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6c63ff]/10 to-[#ff6584]/5" />
              <div className="relative grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-2xl bg-white/5">
                  <div className="text-3xl font-black gradient-text">8+</div>
                  <div className="text-xs text-[#6060a0] mt-1">Years</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5">
                  <div className="text-3xl font-black gradient-text">40+</div>
                  <div className="text-xs text-[#6060a0] mt-1">Experts</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5">
                  <div className="text-3xl font-black gradient-text">4</div>
                  <div className="text-xs text-[#6060a0] mt-1">Offices</div>
                </div>
              </div>
              <div className="relative mt-4 p-4 rounded-2xl bg-white/5 text-center">
                <p className="text-[#8080c0] text-sm italic">
                  &ldquo;Design is not just what it looks like. Design is how it
                  works.&rdquo;
                </p>
                <p className="text-[#6060a0] text-xs mt-2">— Our founding principle</p>
              </div>
            </div>

            {/* Timeline */}
            <h3 className="text-white font-bold text-lg mb-6">Our Journey</h3>
            <div className="relative space-y-0">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#6c63ff]/50 via-[#6c63ff]/20 to-transparent" />

              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="relative flex gap-6 pb-6 last:pb-0"
                >
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-[#050510] border-2 border-[#6c63ff]/50 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#6c63ff]" />
                    </div>
                  </div>
                  <div className="pt-1">
                    <span className="text-[#6c63ff] text-xs font-bold tracking-wider uppercase">
                      {m.year}
                    </span>
                    <p className="text-[#9090c0] text-sm mt-0.5">{m.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
