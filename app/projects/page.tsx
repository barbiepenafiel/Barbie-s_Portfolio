"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { projects } from "@/data/site";
import { fadeUp, stagger } from "@/lib/motion";

type Category = "All" | "App" | "Web Design" | "Brochure" | "Poster";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  // Get unique categories from projects
  const categories: Category[] = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category as Category))),
  ];

  // Filter projects based on selected category
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <main className="relative min-h-screen bg-[#fffdf4]">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-200/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] translate-x-1/3 translate-y-1/3 rounded-full bg-yellow-100/70 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
        {/* Header with back button */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-yellow-300 hover:bg-yellow-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
            <h1 className="mt-6 text-4xl font-bold text-slate-900 lg:text-5xl">
              All Projects
            </h1>
            <p className="mt-2 text-lg text-slate-600">
              Explore my complete collection of work across different categories.
            </p>
          </div>
        </div>

        {/* Category filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-wrap gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-3 font-semibold text-sm transition ${
                selectedCategory === category
                  ? "bg-yellow-400 text-slate-900 shadow-md"
                  : "border border-yellow-200/80 bg-white text-slate-700 hover:border-yellow-300 hover:bg-yellow-50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          key={selectedCategory}
          className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_24px_60px_-35px_rgba(15,23,42,0.35)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/60" />
                <span className="absolute left-5 top-5 rounded-full bg-yellow-300/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-900 shadow-sm">
                  {project.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="rounded-2xl border border-white/70 bg-white/85 p-4 shadow-sm backdrop-blur">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-yellow-100 px-3 py-1 text-[11px] font-medium text-yellow-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-300"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="flex items-center justify-center rounded-3xl border border-slate-200/70 bg-white/50 py-20">
            <p className="text-lg text-slate-600">
              No projects found in this category.
            </p>
          </div>
        )}

        {/* Results count */}
        <p className="mt-8 text-center text-sm text-slate-600">
          Showing {filteredProjects.length} project
          {filteredProjects.length !== 1 ? "s" : ""}
        </p>
      </div>
    </main>
  );
}
