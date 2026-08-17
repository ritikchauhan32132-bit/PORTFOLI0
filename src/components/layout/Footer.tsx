"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUp,
  Mail,
  Heart,
  ShieldAlert,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-slate-900 bg-slate-950/80 backdrop-blur-md pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center space-y-8">
        {/* Top brand and summary */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-mono font-bold text-white text-xs">
              RK
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 max-w-md">
            {PERSONAL_INFO.shortRole} • MATS University, Raipur
          </p>

          <p className="text-xs text-slate-500 font-mono">
            “{PERSONAL_INFO.tagline}”
          </p>
        </div>

        {/* Quick Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <a href="#home" className="hover:text-sky-400 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-sky-400 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-sky-400 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-sky-400 transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-sky-400 transition-colors">
            Education
          </a>
          <a href="#certificates" className="hover:text-sky-400 transition-colors">
            Certificates
          </a>
          <a href="#resume" className="hover:text-sky-400 transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-sky-400 transition-colors">
            Contact
          </a>
          <Link href="/admin" className="hover:text-sky-400 transition-colors flex items-center gap-1">
            <ShieldAlert className="w-3 h-3" />
            Admin
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-sky-500/40 transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-[#0a66c2] hover:border-sky-500/40 transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Bottom copyright & Back to top */}
        <div className="w-full pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 {PERSONAL_INFO.name}. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/40 text-slate-400 hover:text-white transition-all hover:-translate-y-0.5"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
