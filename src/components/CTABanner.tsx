"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 bg-[#06060f] relative overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="relative max-w-4xl mx-auto p-12 md:p-16 rounded-3xl overflow-hidden text-center"
          style={{
            background:
              "linear-gradient(135deg, #6c63ff15 0%, #ff658415 50%, #6c63ff10 100%)",
            border: "1px solid rgba(108,99,255,0.2)",
          }}
        >
          {/* Inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#6c63ff]/10 via-transparent to-[#ff6584]/10 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-40 bg-[#6c63ff] rounded-full opacity-10 blur-[80px] pointer-events-none" />

          {/* Floating dots */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-8 -right-8 w-40 h-40 border border-[#6c63ff]/15 rounded-full pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-6 -left-6 w-24 h-24 border border-[#ff6584]/15 rounded-full pointer-events-none"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6c63ff]/15 border border-[#6c63ff]/25 text-[#9d97ff] text-sm font-medium mb-6">
              <Zap size={14} className="text-[#f7b731]" />
              Limited spots available this quarter
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5 leading-tight">
              Your Vision.
              <br />
              <span className="gradient-text">Our Execution.</span>
            </h2>

            <p className="text-[#7070a0] text-lg max-w-xl mx-auto mb-8">
              Join 50+ companies that trusted DAB to elevate their digital
              presence. Let&apos;s talk about yours.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6c63ff] to-[#8b5cf6] text-white font-bold shadow-lg shadow-[#6c63ff]/30 hover:shadow-[#6c63ff]/50 transition-all cursor-pointer"
              >
                Start a Project
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() =>
                  document
                    .querySelector("#work")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all cursor-pointer"
              >
                See Case Studies
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
