"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import SectionHeading from "@/components/ui/section-heading";
import { socialLinks } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
            title="Let's build something impactful together."
          subtitle="Share your project idea or collaboration request and I will reply as soon as possible."
          align="center"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)] backdrop-blur"
          >
            <motion.h3
              variants={fadeUp}
              className="text-lg font-semibold text-slate-900"
            >
              Contact details
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 text-sm text-slate-600">
              Reach out directly or connect on social platforms for updates and
              collaborations.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-col gap-3"
            >
              {socialLinks.map((item) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm text-slate-700 transition hover:border-yellow-200 hover:text-slate-900"
                  >
                    <item.icon className="h-4 w-4 text-yellow-500" />
                    {item.label}
                  </a>
                );
              })}
            </motion.div>
          </motion.div>
          <motion.form
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)] backdrop-blur"
          >
            <motion.h3
              variants={fadeUp}
              className="text-lg font-semibold text-slate-900"
            >
              Send a message
            </motion.h3>
            <motion.div variants={fadeUp} className="mt-4 grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm text-slate-600">
                  Full name
                  <input
                    type="text"
                    placeholder="Your name"
                    className="rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-200"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-slate-600">
                  Email
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-200"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-sm text-slate-600">
                Project details
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="resize-none rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-200"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-yellow-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-300"
              >
                Send Message
              </button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
