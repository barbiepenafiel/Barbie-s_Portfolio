"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";
import { profile } from "@/data/site";

const primaryButton =
  "inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-[0_15px_30px_-20px_rgba(250,204,21,0.8)] transition hover:-translate-y-0.5 hover:bg-yellow-300";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-yellow-200 hover:bg-white";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-10 h-72 w-72 rounded-full bg-yellow-200/70 blur-3xl animate-[float_12s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 -translate-x-1/2 translate-y-1/3 rounded-full bg-yellow-100/80 blur-3xl animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.2),_transparent_45%)]" />
      </div>
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-700 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Creative IT student
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m <span className="text-yellow-500">{profile.name}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg font-medium text-slate-700">
              {profile.headline}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="max-w-2xl text-base text-slate-600"
            >
              I build clean, premium digital experiences that blend technical
              precision with modern visual design. From web apps to brand assets,
              I focus on clarity, usability, and impact.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="#projects" className={primaryButton}>
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="#contact" className={secondaryButton}>
                Contact Me
                <Mail className="h-4 w-4" />
              </Link>
              <a
                href="https://drive.google.com/file/d/1HPv9U4uCF_VUv2bOnrfub1DTJVuEKz1Z/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className={secondaryButton}
              >
                Resume
                <FileText className="h-4 w-4" />
              </a>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-3 text-xs text-slate-600"
            >
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm">
                Web development
              </span>
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm">
                UI/UX design
              </span>
              <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm">
                Brand visuals
              </span>
            </motion.div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="relative mt-0.15 lg:mt-3"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-2xl bg-yellow-300/70 blur-xl" />
            <div className="absolute -bottom-8 left-6 h-20 w-20 rounded-full bg-yellow-100/90 blur-xl" />
            <div className="relative rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.45)] backdrop-blur">
              <div className="relative overflow-hidden rounded-2xl bg-slate-50">
                <Image
                  src={profile.image}
                  alt={`${profile.name} portrait`}
                  width={600}
                  height={720}
                  className="h-auto w-full"
                  priority
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
                <span className="rounded-full bg-yellow-100 px-3 py-1 font-medium text-yellow-700">
                  Available for projects
                </span>
                <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                  Freelancer-ready
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
