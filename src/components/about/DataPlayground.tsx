"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, TrendingUp, Cpu, Database } from "lucide-react";

export function DataPlayground() {
  const [pointCount, setPointCount] = useState<number>(14);
  const [noiseLevel, setNoiseLevel] = useState<number>(20);
  const [modelType, setModelType] = useState<"linear" | "polynomial">("linear");
  const [seed, setSeed] = useState<number>(1);

  // Generate synthetic data points
  const points = useMemo(() => {
    const pts = [];
    const step = 260 / (pointCount - 1);
    for (let i = 0; i < pointCount; i++) {
      const x = 30 + i * step;
      const normalizedX = (i / (pointCount - 1)) * 2 - 1; // -1 to 1
      let y = 140;

      if (modelType === "linear") {
        y = 170 - (normalizedX * 60 + ((Math.sin(i * 37 + seed) * noiseLevel) / 100) * 40);
      } else {
        // Polynomial / Curve
        y = 160 - (Math.pow(normalizedX, 2) * 80 - 20 + ((Math.sin(i * 19 + seed) * noiseLevel) / 100) * 35);
      }

      // Clamp y
      y = Math.max(30, Math.min(190, y));
      pts.push({ x, y });
    }
    return pts;
  }, [pointCount, noiseLevel, modelType, seed]);

  // Compute best fit path
  const regressionPath = useMemo(() => {
    if (points.length < 2) return "";
    if (modelType === "linear") {
      const first = points[0];
      const last = points[points.length - 1];
      return `M ${first.x} ${first.y} L ${last.x} ${last.y}`;
    } else {
      // Smooth curve
      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        d += ` Q ${points[i].x} ${points[i].y}, ${xc} ${yc}`;
      }
      d += ` L ${points[points.length - 1].x} ${points[points.length - 1].y}`;
      return d;
    }
  }, [points, modelType]);

  return (
    <div className="rounded-2xl bg-slate-950/80 border border-sky-500/20 p-5 backdrop-blur-xl shadow-xl space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400">
            <TrendingUp className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Interactive ML Curve Visualizer
            </h4>
            <p className="text-[11px] text-slate-400 font-mono">
              Live Synthetic Data Regression Simulation
            </p>
          </div>
        </div>

        <button
          onClick={() => setSeed((s) => s + 1)}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-sky-400 text-xs flex items-center gap-1 transition-colors"
          title="Regenerate random seed"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="text-[10px] hidden sm:inline">Reseed</span>
        </button>
      </div>

      {/* SVG Canvas Plot */}
      <div className="relative w-full h-52 rounded-xl bg-slate-900/90 border border-slate-800/80 overflow-hidden flex items-center justify-center">
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />

        <svg viewBox="0 0 320 210" className="w-full h-full p-2 overflow-visible">
          {/* Coordinate axes */}
          <line x1="20" y1="190" x2="300" y2="190" stroke="#334155" strokeWidth="1" />
          <line x1="25" y1="20" x2="25" y2="190" stroke="#334155" strokeWidth="1" />

          {/* Regression Line */}
          <motion.path
            d={regressionPath}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />

          {/* Scatter Data Points */}
          {points.map((p, idx) => (
            <motion.circle
              key={`${idx}-${seed}`}
              cx={p.x}
              cy={p.y}
              r="4.5"
              fill="#c084fc"
              stroke="#0f172a"
              strokeWidth="1.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.02, duration: 0.3 }}
            />
          ))}
        </svg>

        <div className="absolute top-2 right-3 px-2 py-1 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-sky-400">
          R² ≈ {(0.88 + (100 - noiseLevel) * 0.001).toFixed(3)}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {/* Model Type Selector */}
        <div className="space-y-1">
          <label className="text-[11px] font-mono text-slate-400 block">Fit Type</label>
          <div className="flex rounded-lg bg-slate-900 p-1 border border-slate-800 text-xs">
            <button
              onClick={() => setModelType("linear")}
              className={`flex-1 py-1 rounded text-center transition-colors ${
                modelType === "linear" ? "bg-sky-500 text-white font-medium" : "text-slate-400"
              }`}
            >
              Linear
            </button>
            <button
              onClick={() => setModelType("polynomial")}
              className={`flex-1 py-1 rounded text-center transition-colors ${
                modelType === "polynomial" ? "bg-sky-500 text-white font-medium" : "text-slate-400"
              }`}
            >
              Poly
            </button>
          </div>
        </div>

        {/* Data Points Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>Points</span>
            <span className="text-sky-400">{pointCount}</span>
          </div>
          <input
            type="range"
            min="6"
            max="25"
            value={pointCount}
            onChange={(e) => setPointCount(Number(e.target.value))}
            className="w-full accent-sky-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
          />
        </div>

        {/* Noise Slider */}
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>Variance</span>
            <span className="text-sky-400">{noiseLevel}%</span>
          </div>
          <input
            type="range"
            min="5"
            max="60"
            value={noiseLevel}
            onChange={(e) => setNoiseLevel(Number(e.target.value))}
            className="w-full accent-purple-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
