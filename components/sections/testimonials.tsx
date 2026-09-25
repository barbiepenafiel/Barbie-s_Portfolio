"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { fadeUp, stagger } from "@/lib/motion";
import { testimonials } from "@/data/site";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-slate-50/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted for clean, modern, and reliable work."
            subtitle="Feedback from classmates, clients, and collaborators who value both technical skill and strong design."
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={fadeUp}
              className="flex h-full flex-col gap-4 rounded-3xl border border-slate-200/70 bg-white/90 p-6 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={64}
                  height={64}
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600">{testimonial.feedback}</p>
              <div className="flex items-center gap-1 text-yellow-400">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={`${testimonial.name}-star-${index}`}
                    className="h-4 w-4"
                    fill="currentColor"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
