"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email us", value: "hello@dabagency.io" },
  { icon: Phone, label: "Call us", value: "+1 (212) 555-0190" },
  { icon: MapPin, label: "Visit us", value: "New York · London · Dubai" },
];

export default function Contact() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 bg-[#06060f] relative overflow-hidden w-full">
      {/* Glows */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#6c63ff] rounded-full opacity-[0.07] blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#ff6584] rounded-full opacity-[0.05] blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/20 text-[#9d97ff] text-sm font-medium mb-5">
            Contact
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-5">
            Ready to Build
            <br />
            <span className="gradient-text">Something Great?</span>
          </h2>
          <p className="text-[#7070a0] text-lg max-w-2xl mx-auto">
            Tell us about your project. We&apos;ll get back to you within one
            business day with an initial proposal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 p-5 rounded-2xl card-glass"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#6c63ff]/15 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#6c63ff]" />
                    </div>
                    <div>
                      <p className="text-[#6060a0] text-xs uppercase tracking-widest font-medium">
                        {item.label}
                      </p>
                      <p className="text-white font-semibold text-sm mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Process mini-steps */}
            <div className="p-6 rounded-2xl card-glass">
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">
                How it works
              </h4>
              <div className="space-y-3">
                {[
                  "1. Submit your brief",
                  "2. We review & respond in 24h",
                  "3. Discovery call & proposal",
                  "4. Kickoff & build 🚀",
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#6c63ff]/20 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#6c63ff]" />
                    </div>
                    <span className="text-[#8080c0] text-sm">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 rounded-2xl card-glass border border-[#43e97b]/20"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#43e97b]/15 flex items-center justify-center mb-5">
                  <CheckCircle2 size={32} className="text-[#43e97b]" />
                </div>
                <h3 className="text-2xl font-black text-white mb-3">
                  Message Received!
                </h3>
                <p className="text-[#7070a0]">
                  Thanks for reaching out. We&apos;ll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl card-glass border border-[#6c63ff]/10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { name: "name", label: "Your Name", placeholder: "Jane Smith", type: "text" },
                    { name: "email", label: "Email Address", placeholder: "jane@company.com", type: "email" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-[#7070a0] uppercase tracking-widest mb-2">
                        {field.label}
                      </label>
                      <input
                        required
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.name as keyof typeof form]}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, [field.name]: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#4040a0] text-sm focus:outline-none focus:border-[#6c63ff]/50 focus:bg-white/8 transition-all"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#7070a0] uppercase tracking-widest mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      placeholder="Your Company"
                      value={form.company}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, company: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#4040a0] text-sm focus:outline-none focus:border-[#6c63ff]/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7070a0] uppercase tracking-widest mb-2">
                      Budget Range
                    </label>
                    <select
                      value={form.budget}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, budget: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#0d0d20] border border-white/10 text-[#a0a0c0] text-sm focus:outline-none focus:border-[#6c63ff]/50 transition-all cursor-pointer"
                    >
                      <option value="">Select budget</option>
                      <option>$5K – $15K</option>
                      <option>$15K – $50K</option>
                      <option>$50K – $150K</option>
                      <option>$150K+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#7070a0] uppercase tracking-widest mb-2">
                    Tell us about your project
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your project, goals, and timeline..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#4040a0] text-sm focus:outline-none focus:border-[#6c63ff]/50 transition-all resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#6c63ff] to-[#8b5cf6] text-white font-bold shadow-lg shadow-[#6c63ff]/25 hover:shadow-[#6c63ff]/40 transition-shadow cursor-pointer"
                >
                  Send Message
                  <Send size={16} />
                </motion.button>

                <p className="text-center text-[#4040a0] text-xs">
                  By submitting you agree to our Privacy Policy. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
