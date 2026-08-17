"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Terminal, Database } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      className="relative flex items-center justify-center p-4 md:p-8"
    >
      {/* Ambient background glow */}
      <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/20 to-purple-500/20 blur-3xl -z-10 animate-pulse-glow" />

      {/* Outer rotating gradient frame */}
      <div className="relative group">
        <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 opacity-70 blur-md group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-border-glow" />

        {/* Card Container */}
        <div className="relative rounded-3xl p-2.5 bg-slate-950/90 backdrop-blur-xl border border-slate-700/60 shadow-2xl overflow-hidden">
          {/* Profile Photo Container */}
          <div className="relative w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden bg-slate-900">
            <Image
              src={PERSONAL_INFO.profileImage}
              alt="Ritik Kumar"
              fill
              priority
              sizes="(max-width: 768px) 280px, 320px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Subtle bottom vignette overlay for badge readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

            {/* Bottom status badge inside photo */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-lg">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-medium text-slate-200">
                  MATS University
                </span>
              </div>
              <span className="text-[11px] font-mono text-sky-400 font-semibold uppercase tracking-wider">
                BCA Student
              </span>
            </div>
          </div>
        </div>

        {/* Floating Interactive Badge 1: Data Science */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-4 -left-4 md:-top-6 md:-left-6 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-sky-500/40 shadow-xl"
        >
          <div className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-400">Focus</div>
            <div className="text-xs font-semibold text-white">Data Science & ML</div>
          </div>
        </motion.div>

        {/* Floating Interactive Badge 2: Python / Developer */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-indigo-500/40 shadow-xl"
        >
          <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-400">Coding</div>
            <div className="text-xs font-semibold text-white">Python & Web Dev</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
