"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Share2, X } from "lucide-react";

const team = [
  {
    name: "Alex Demir",
    role: "CEO & Co-Founder",
    bio: "Serial entrepreneur with exits in SaaS and e-commerce. Obsessed with product-market fit.",
    initials: "AD",
    gradient: "from-[#6c63ff] to-[#8b5cf6]",
    glow: "#6c63ff",
  },
  {
    name: "Bianca Osei",
    role: "Chief Design Officer",
    bio: "Ex-Pentagram — crafting visual identities for global brands for 12 years.",
    initials: "BO",
    gradient: "from-[#ff6584] to-[#f7b731]",
    glow: "#ff6584",
  },
  {
    name: "Riku Tanaka",
    role: "Head of Engineering",
    bio: "Full-stack architect. Built systems that scale to millions. Open source contributor.",
    initials: "RT",
    gradient: "from-[#43e97b] to-[#38bdf8]",
    glow: "#43e97b",
  },
  {
    name: "Sophie Müller",
    role: "VP of Growth",
    bio: "Grew three startups from seed to Series B. Turns data into campaigns that convert.",
    initials: "SM",
    gradient: "from-[#a78bfa] to-[#6c63ff]",
    glow: "#a78bfa",
  },
  {
    name: "Marcus Webb",
    role: "Creative Director",
    bio: "Award-winning director who has worked with Nike, Spotify, and Apple.",
    initials: "MW",
    gradient: "from-[#38bdf8] to-[#43e97b]",
    glow: "#38bdf8",
  },
  {
    name: "Priya Nair",
    role: "Head of Strategy",
    bio: "McKinsey alumni. Helps clients find clarity in complexity and act with confidence.",
    initials: "PN",
    gradient: "from-[#f7b731] to-[#ff6584]",
    glow: "#f7b731",
  },
];

function TeamCard({
  member,
  index,
}: {
  member: (typeof team)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative p-6 rounded-2xl card-glass border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 40px ${member.glow}10` }}
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Avatar */}
        <div className="relative mb-4">
          <div
            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-2xl font-black shadow-lg`}
            style={{ boxShadow: `0 8px 32px ${member.glow}30` }}
          >
            {member.initials}
          </div>
          {/* status dot */}
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#43e97b] border-2 border-[#0d0d20]" />
        </div>

        <h3 className="text-white font-bold text-lg">{member.name}</h3>
        <p
          className="text-sm font-medium mb-3 mt-0.5"
          style={{ color: member.glow }}
        >
          {member.role}
        </p>
        <p className="text-[#6060a0] text-sm leading-relaxed mb-5">
          {member.bio}
        </p>

        {/* Social links */}
        <div className="flex gap-3">
          {[Share2, X].map((Icon, i) => (
            <button
              key={i}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              aria-label={i === 0 ? "LinkedIn" : "Twitter"}
            >
              <Icon size={14} className="text-[#8080b0]" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="team" className="py-32 bg-[#06060f] relative overflow-hidden w-full">
      {/* Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#ff6584] rounded-full opacity-[0.04] blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/20 text-[#9d97ff] text-sm font-medium mb-5">
            The People
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5">
            Meet the{" "}
            <span className="gradient-text">Minds Behind DAB</span>
          </h2>
          <p className="text-[#7070a0] text-lg max-w-2xl mx-auto">
            A diverse team of creative thinkers, technical experts, and strategic
            doers who care deeply about the work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* Join the team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center p-8 rounded-2xl card-glass border border-[#6c63ff]/15"
        >
          <p className="text-white font-bold text-xl mb-2">
            Want to join the team?
          </p>
          <p className="text-[#6060a0] text-sm mb-5">
            We&apos;re always looking for exceptional talent. Check our open roles.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#6c63ff] to-[#8b7fff] text-white font-semibold text-sm shadow-lg shadow-[#6c63ff]/25 cursor-pointer"
          >
            View Open Roles →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
