"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  FileText,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Terminal,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function ResumeSection() {
  const highlights = [
    "Pursuing Bachelor of Computer Applications (BCA) at MATS University, Raipur",
    "Hands-on experience in Python, Pandas, NumPy, Scikit-Learn, and SQL queries",
    "Experience developing full-stack web applications with React, Next.js & Tailwind CSS",
    "Continuous learner exploring modern Machine Learning and AI tooling",
  ];

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-slate-950/40">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          badge="Curriculum Vitae"
          title="Resume &amp; Summary"
          subtitle="A comprehensive overview of my technical profile, education, and development competencies."
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-sky-500/30 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
                <FileText className="w-3.5 h-3.5" />
                <span>PDF Document • Updated 2026</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Download Official Resume
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Looking for a dedicated Data Science student with programming fundamentals in Python, SQL, and Full-Stack development? Download my resume for a detailed view of my coursework and projects.
              </p>

              {/* Highlights List */}
              <div className="space-y-2 pt-2">
                {highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-400 flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Big Download Button */}
            <div className="flex flex-col items-center gap-3">
              <a
                href="/resume.pdf"
                download="Ritik_Kumar_Resume.pdf"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 text-white font-bold text-base shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Download className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              <span className="text-[11px] font-mono text-slate-500">
                Direct PDF Download • 1 Page
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
