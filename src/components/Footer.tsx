"use client";

import { motion } from "framer-motion";
import { X, Share2, AtSign, Code2, ArrowUpRight } from "lucide-react";

const footerLinks = {
  Services: ["Web Development", "Brand Identity", "Growth Marketing", "Digital Strategy", "Content Creation"],
  Company: ["About", "Our Work", "Team", "Careers", "Press Kit"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const socials = [
  { Icon: X, label: "X (Twitter)" },
  { Icon: Share2, label: "LinkedIn" },
  { Icon: AtSign, label: "Instagram" },
  { Icon: Code2, label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="bg-[#03030c] border-t border-[#6c63ff]/10 pt-16 pb-8 relative overflow-hidden w-full">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(108,99,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c63ff] to-[#ff6584] flex items-center justify-center font-black text-white text-lg">
                D
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                DAB<span className="text-[#6c63ff]">.</span>
              </span>
            </div>
            <p className="text-[#5050a0] text-sm leading-relaxed mb-6 max-w-xs">
              Design. Architecture. Build. — We craft bold digital experiences
              that drive real business results.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ Icon, label }) => (
                <motion.button
                  key={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-[#6c63ff]/30 hover:bg-[#6c63ff]/10 flex items-center justify-center text-[#5050a0] hover:text-[#9d97ff] transition-all cursor-pointer"
                  aria-label={label}
                >
                  <Icon size={15} />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-[#5050a0] hover:text-[#9d97ff] text-sm transition-colors cursor-pointer text-left flex items-center gap-1 group">
                      {link}
                      <ArrowUpRight
                        size={11}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#6c63ff]/08 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#3030a0] text-xs">
            © {new Date().getFullYear()} DAB Digital Agency. All rights reserved.
          </p>
          <p className="text-[#3030a0] text-xs">
            Made with{" "}
            <span className="text-[#ff6584]">♥</span>
            {" "}in New York, London & Dubai
          </p>
        </div>
      </div>
    </footer>
  );
}
