"use client";

import { motion } from "framer-motion";
import { socialLinks } from "@/data/site";

export default function FloatingSocials() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
      className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex"
    >
      {socialLinks.map((item) => {
        const isExternal = item.href.startsWith("http");
        return (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/80 text-slate-700 shadow-sm transition hover:-translate-y-1 hover:text-slate-900"
          >
            <item.icon className="h-5 w-5" />
          </a>
        );
      })}
    </motion.div>
  );
}
