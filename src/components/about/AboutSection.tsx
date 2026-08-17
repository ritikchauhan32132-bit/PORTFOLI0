"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  BarChart3,
  Code2,
  Database,
  Cpu,
  CheckCircle2,
  BookOpen,
  MapPin,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO, ABOUT_ME } from "@/data/portfolioData";
import { DataPlayground } from "./DataPlayground";

const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 className="w-5 h-5 text-sky-400" />,
  Code2: <Code2 className="w-5 h-5 text-indigo-400" />,
  Database: <Database className="w-5 h-5 text-purple-400" />,
  Cpu: <Cpu className="w-5 h-5 text-emerald-400" />,
};

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Profile Overview"
          title="About Me"
          subtitle="Discover my academic path, technical focus, and commitment to data science and software development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Photo & Interactive Data Playground */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Student ID Card presentation */}
            <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-sky-500/10 rounded-full blur-2xl -z-10 group-hover:bg-sky-500/20 transition-colors" />

              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-sky-400/40 shadow-md flex-shrink-0">
                  <Image
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs text-sky-400 font-mono flex items-center gap-1 mt-0.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    BCA Student
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {PERSONAL_INFO.university}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-800 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-800/50">
                  <span className="text-slate-400">Current Degree</span>
                  <span className="font-semibold text-slate-200">
                    BCA (Computer Applications)
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/50">
                  <span className="text-slate-400">University</span>
                  <span className="font-semibold text-slate-200">
                    MATS University, Raipur
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/50">
                  <span className="text-slate-400">Primary Focus</span>
                  <span className="font-semibold text-sky-400">
                    Data Science &amp; Python
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Status</span>
                  <span className="font-semibold text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Learning &amp; Building
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Data Science Visualizer */}
            <DataPlayground />
          </motion.div>

          {/* Right Column: Bio Narrative & Four Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Story Paragraphs */}
            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              <p className="font-medium text-white text-lg sm:text-xl">
                {ABOUT_ME.intro}
              </p>
              {ABOUT_ME.paragraphs.map((p, idx) => (
                <p key={idx} className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {/* Four Pillars / Interest Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ABOUT_ME.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-sky-500/30 hover:bg-slate-900/80 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 group-hover:scale-110 transition-transform">
                      {iconMap[pillar.icon] || <Sparkles className="w-5 h-5 text-sky-400" />}
                    </div>
                    <h4 className="font-semibold text-white text-sm group-hover:text-sky-300 transition-colors">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quick Skills Highlight Strip */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-400" />
                <span className="text-xs sm:text-sm font-semibold text-white">
                  Academic Focus &amp; Practical Projects
                </span>
              </div>
              <a
                href="#skills"
                className="text-xs font-mono font-medium text-sky-400 hover:text-sky-300 underline underline-offset-4"
              >
                Explore Technical Stack →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
