"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import SectionHeading from "@/components/ui/section-heading";
import { profile, skillBadges } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-slate-50/70 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-2xl bg-yellow-200/80 blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.35)]">
              <Image
                src={profile.image}
                alt={`${profile.name} portrait`}
                width={600}
                height={720}
                className="h-auto w-full rounded-2xl"
              />
            </div>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-6"
          >
            <SectionHeading
              eyebrow="About"
              title="Designing with clarity, building with care."
              subtitle="I am an IT student passionate about creativity and technology. I combine clean code with visual storytelling to craft professional digital experiences."
            />
            <motion.p variants={fadeUp} className="text-base text-slate-600">
              My experience spans web development, brochure design, poster design,
              UI/UX design, portfolio websites, and branding materials. I enjoy
              working across both technical and graphic design workflows to
              deliver cohesive results.
            </motion.p>
            <motion.ul
              variants={fadeUp}
              className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2"
            >
              {[
                "Web development",
                "Brochure design",
                "Poster design",
                "UI/UX design",
                "Portfolio websites",
                "Branding materials",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  {item}
                </li>
              ))}
            </motion.ul>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-2"
            >
              {skillBadges.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-200/70 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
