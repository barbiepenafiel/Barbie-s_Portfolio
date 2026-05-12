"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/section-heading";
import { fadeUp, stagger } from "@/lib/motion";
import { services } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Creative services that cover both design and development."
          subtitle="From print materials to modern web interfaces, each service is designed to elevate your brand with polished visuals and clean experiences."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="group rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:border-yellow-200/80 hover:shadow-[0_20px_60px_-35px_rgba(250,204,21,0.8)]"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-600">
                <service.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
