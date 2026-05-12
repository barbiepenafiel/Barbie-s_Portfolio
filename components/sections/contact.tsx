"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import SectionHeading from "@/components/ui/section-heading";
import { socialLinks } from "@/data/site";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const isSubmitting = status === "loading";

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          payload?.error ?? "Something went wrong. Please try again."
        );
        return;
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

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
            onSubmit={handleSubmit}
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
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    disabled={isSubmitting}
                    className="rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-200"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-slate-600">
                  Email
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    disabled={isSubmitting}
                    className="rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-200"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-sm text-slate-600">
                Project details
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                  className="resize-none rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-200"
                />
              </label>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-full bg-yellow-400 px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
              {status === "success" && (
                <p role="status" className="text-sm text-emerald-600">
                  Thanks! Your message has been sent.
                </p>
              )}
              {status === "error" && (
                <p role="status" className="text-sm text-rose-600">
                  {errorMessage}
                </p>
              )}
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
