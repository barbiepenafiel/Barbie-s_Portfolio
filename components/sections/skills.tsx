"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { fadeUp, stagger } from "@/lib/motion";
import { skills } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="A balanced mix of technical and visual expertise."
          subtitle="Focused on frontend development, UI/UX, and graphic design with a premium, detail-driven approach."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-6 lg:grid-cols-2"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={fadeUp}
              className="rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">
                  {skill.name}
                </h3>
                <span className="text-sm font-medium text-slate-500">
                  {skill.level}%
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {skill.description}
              </p>
              <div className="mt-4 h-2 rounded-full bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="h-2 rounded-full bg-yellow-400"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
