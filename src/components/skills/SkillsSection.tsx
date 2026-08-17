"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Database,
  Layout,
  Wrench,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const tabs = ["All", "Programming", "Data & Database", "Web Development", "Tools"];

  // Filter skills based on selected tab
  const allSkills = SKILL_CATEGORIES.flatMap((category) =>
    category.skills.map((skill) => ({ ...skill, categoryName: category.title }))
  );

  const displayedSkills =
    activeTab === "All"
      ? allSkills
      : allSkills.filter((s) => {
          if (activeTab === "Programming") return s.categoryName === "Programming Languages";
          if (activeTab === "Data & Database") return s.categoryName === "Data & Database";
          if (activeTab === "Web Development") return s.categoryName === "Web Development";
          if (activeTab === "Tools") return s.categoryName === "Tools & Environment";
          return true;
        });

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Technical Competencies"
          title="Skills & Technologies"
          subtitle="Explore the programming languages, data science frameworks, databases, and development tools I use to build solutions."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab
                  ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25 scale-105"
                  : "bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {displayedSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className="group relative p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 hover:bg-slate-900/90 transition-all duration-300 shadow-lg hover:shadow-sky-500/10 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Skill Name and Level Badge */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400 group-hover:scale-110 group-hover:border-sky-500/40 transition-all">
                        <Terminal className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-base group-hover:text-sky-300 transition-colors">
                          {skill.name}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          {skill.category}
                        </span>
                      </div>
                    </div>

                    {/* Level Pill without fake percentages */}
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        skill.level === "Proficient"
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : skill.level === "Intermediate"
                          ? "bg-sky-500/10 text-sky-400 border-sky-500/30"
                          : "bg-purple-500/10 text-purple-400 border-purple-500/30"
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Skill Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {skill.description}
                  </p>
                </div>

                {/* Bottom Highlight Indicator */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1 text-slate-400">
                    <CheckCircle2 className="w-3 h-3 text-sky-400" />
                    Practical Knowledge
                  </span>
                  {skill.highlight && (
                    <span className="text-amber-400/90 font-mono text-[10px] flex items-center gap-0.5">
                      ★ Core Skill
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
