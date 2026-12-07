"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GripHorizontal, X } from "lucide-react";

interface RetroWindowProps {
  title: string;
  badge?: string;
  accentColor?: string;
  zIndex: number;
  initialOffset: { x: number; y: number };
  onClose: () => void;
  onFocus: () => void;
  children: React.ReactNode;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function RetroWindow({
  title,
  badge,
  accentColor = "#F59E0B",
  zIndex,
  initialOffset,
  onClose,
  onFocus,
  children,
}: RetroWindowProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      drag
      dragMomentum={false}
      onMouseDown={onFocus}
      initial={
        prefersReducedMotion
          ? { opacity: 0, x: initialOffset.x, y: initialOffset.y }
          : { opacity: 0, scale: 0.95, x: initialOffset.x, y: initialOffset.y + 10 }
      }
      animate={{ opacity: 1, scale: 1, x: initialOffset.x, y: initialOffset.y }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.95, y: initialOffset.y + 10 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0.16, ease: EASE_OUT }
          : { type: "spring", duration: 0.36, bounce: 0.15 }
      }
      style={{ zIndex }}
      className="fixed left-1/2 top-1/2 -ml-[175px] -mt-[215px] w-[350px] sm:-ml-[225px] sm:w-[450px] max-w-[92vw] rounded-2xl border border-slate-900/10 bg-[#FFFDF9]/95 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(15,23,42,0.38)] overflow-hidden"
    >
      {/* 精致轻复古标题栏（按住可拖拽，支持多窗层叠与 Esc 关闭） */}
      <div
        title="按住标题栏可自由拖动窗口，按 Esc 关闭"
        className="flex items-center justify-between px-4 py-3 border-b border-slate-900/8 bg-white/70 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            style={{ backgroundColor: accentColor }}
            className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
          />
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-800 truncate">
            {title}
          </span>
          {badge && (
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-slate-100 text-slate-500 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <GripHorizontal className="hidden sm:block w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="关闭窗口"
            className="w-6 h-6 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-200/70 transition-colors duration-150 ease-[var(--ease-out)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 窗口内容区（极淡点阵底纹） */}
      <div
        className="p-5 max-h-[65vh] overflow-y-auto text-slate-800"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15,23,42,0.055) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}
