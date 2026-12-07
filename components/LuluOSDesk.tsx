"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Sun,
  Moon,
  Eye,
  EyeOff,
  FileText,
  Sparkles,
  Send,
  ArrowUpLeft,
  ArrowUpRight,
  QrCode,
} from "lucide-react";
import { RetroWindow } from "./RetroWindow";
import { CoverEntry } from "./CoverEntry";
import {
  HOTSPOTS,
  WORKS,
  CONTRASTS,
  FORTUNE_QUOTES,
  INITIAL_NOTES,
  type WindowId,
  type Mode,
  type HotspotItem,
} from "@/data/luluData";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const COVER_SEEN_KEY = "lulu_os_cover_seen";
const NOTES_STORAGE_KEY = "lulu_os_guestbook_notes";

interface GuestNote {
  id: number;
  author: string;
  text: string;
  color: string;
}

export function LuluOSDesk() {
  const prefersReducedMotion = useReducedMotion();
  // 控制是否显示封面入口（同会话内从项目详情页返回时自动跳过封面）
  const [showCover, setShowCover] = useState(true);
  // 默认月夜开灯模式（focus），与深色封面过渡最自然高级
  const [mode, setMode] = useState<Mode>("focus");
  const [showHotspots, setShowHotspots] = useState(true);
  const [hoveredSpot, setHoveredSpot] = useState<HotspotItem | null>(null);
  const [openWindows, setOpenWindows] = useState<WindowId[]>([]);
  const [zOrder, setZOrder] = useState<WindowId[]>([]);
  const [clock, setClock] = useState("22:15");
  const [showWechatQr, setShowWechatQr] = useState(false);

  // 罗盘抽签 & 留言状态
  const [fortune, setFortune] = useState(FORTUNE_QUOTES[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [notes, setNotes] = useState<GuestNote[]>(INITIAL_NOTES);
  const [noteInput, setNoteInput] = useState("");
  const [authorInput, setAuthorInput] = useState("");

  const jumpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fortuneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 读取会话封面记忆与本地留言
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(COVER_SEEN_KEY) === "1") {
        setShowCover(false);
      }
    } catch {
      // ignore storage restrictions
    }

    try {
      const saved = window.localStorage.getItem(NOTES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestNote[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setNotes(parsed);
        }
      }
    } catch {
      // ignore invalid JSON or storage restrictions
    }
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("zh-CN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // 按 Esc 快速关闭最顶层弹窗
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setZOrder((prev) => {
        if (prev.length === 0) return prev;
        const topId = prev[prev.length - 1];
        setOpenWindows((wins) => wins.filter((w) => w !== topId));
        return prev.slice(0, -1);
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
      if (fortuneTimerRef.current) clearTimeout(fortuneTimerRef.current);
    };
  }, []);

  const dismissCover = () => {
    setShowCover(false);
    try {
      window.sessionStorage.setItem(COVER_SEEN_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
  };

  const openApp = (id: WindowId) => {
    setOpenWindows((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const closeApp = (id: WindowId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
    setZOrder((prev) => prev.filter((w) => w !== id));
  };

  const focusApp = (id: WindowId) => {
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const handleSpotClick = (spot: HotspotItem) => {
    if (spot.action === "toggle-mode") {
      setMode((m) => (m === "focus" ? "chill" : "focus"));
    } else {
      openApp(spot.action);
    }
  };

  const handleJumpFromCover = (id: "about" | "works") => {
    dismissCover();
    if (jumpTimerRef.current) clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = setTimeout(
      () => openApp(id),
      prefersReducedMotion ? 120 : 380
    );
  };

  const spinFortune = () => {
    setIsSpinning(true);
    if (fortuneTimerRef.current) clearTimeout(fortuneTimerRef.current);
    fortuneTimerRef.current = setTimeout(() => {
      const next = FORTUNE_QUOTES[Math.floor(Math.random() * FORTUNE_QUOTES.length)];
      setFortune(next);
      setIsSpinning(false);
    }, prefersReducedMotion ? 80 : 320);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    const palette = ["#FEF9C3", "#E0F2FE", "#FCE7F3", "#DCFCE7"];
    setNotes((prev) => {
      const updated = [
        {
          id: Date.now(),
          author: authorInput.trim() || "匿名访客",
          text: noteInput.trim(),
          color: palette[prev.length % palette.length],
        },
        ...prev,
      ];
      try {
        window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage restrictions
      }
      return updated;
    });
    setNoteInput("");
    setAuthorInput("");
  };

  const isFocus = mode === "focus";

  const getSpotLabel = (spot: HotspotItem) =>
    isFocus ? spot.focusLabel ?? spot.label : spot.chillLabel ?? spot.label;

  const getSpotCrtDesc = (spot: HotspotItem) =>
    isFocus ? spot.focusCrtDesc ?? spot.crtDesc : spot.chillCrtDesc ?? spot.crtDesc;

  return (
    <div
      className={`lulu-os-root min-h-screen w-full transition-colors duration-500 ease-[var(--ease-out)] flex flex-col ${
        isFocus ? "bg-[#141824] text-slate-100" : "bg-[#FBF7EE] text-slate-800"
      }`}
    >
      {/* 封面过场层 */}
      <AnimatePresence>
        {showCover && (
          <CoverEntry
            onEnter={dismissCover}
            onJumpToWindow={handleJumpFromCover}
          />
        )}
      </AnimatePresence>

      {/* 顶部极简磨砂任务栏 */}
      <header className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-2 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCover(true)}
            title="返回封面"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-[background-color,border-color,color] duration-200 ease-[var(--ease-out)] cursor-pointer ${
              isFocus
                ? "bg-white/8 hover:bg-white/15 text-white/85 border border-white/10"
                : "bg-slate-900/5 hover:bg-slate-900/10 text-slate-700 border border-slate-900/8"
            }`}
          >
            <ArrowUpLeft className="w-3.5 h-3.5" />
            <span>LULU.OS</span>
          </button>

          <span
            className={`hidden md:inline-block text-xs font-mono ${
              isFocus ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {isFocus ? "深夜开灯 · 认真搞 AI" : "晴天自然醒 · 松弛模式"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* 双段式昼夜切换开关（桌面端 & 移动端一眼可识别） */}
          <div
            role="group"
            aria-label="切换白天晴天或深夜开灯模式"
            className={`relative inline-flex items-center p-0.5 rounded-full border text-xs font-medium ${
              isFocus
                ? "bg-white/6 border-white/12"
                : "bg-slate-900/5 border-slate-900/10"
            }`}
          >
            <button
              type="button"
              onClick={() => setMode("chill")}
              aria-pressed={!isFocus}
              className={`relative z-10 flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors duration-200 ease-[var(--ease-out)] cursor-pointer ${
                !isFocus
                  ? "text-slate-900"
                  : "text-white/55 hover:text-white/85"
              }`}
            >
              {!isFocus && (
                <motion.span
                  layoutId="desk-mode-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.12 }
                      : { type: "spring", duration: 0.32, bounce: 0.12 }
                  }
                  className="absolute inset-0 rounded-full bg-white shadow-sm -z-10"
                />
              )}
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>晴天</span>
            </button>

            <button
              type="button"
              onClick={() => setMode("focus")}
              aria-pressed={isFocus}
              className={`relative z-10 flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors duration-200 ease-[var(--ease-out)] cursor-pointer ${
                isFocus
                  ? "text-amber-100"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {isFocus && (
                <motion.span
                  layoutId="desk-mode-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.12 }
                      : { type: "spring", duration: 0.32, bounce: 0.12 }
                  }
                  className="absolute inset-0 rounded-full bg-amber-400/20 border border-amber-300/35 -z-10"
                />
              )}
              <Moon className="w-3.5 h-3.5 text-amber-300" />
              <span>深夜</span>
            </button>
          </div>

          {/* 纯享画面 / 显示入口 */}
          <button
            onClick={() => setShowHotspots((s) => !s)}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-[background-color,border-color,color] duration-200 ease-[var(--ease-out)] cursor-pointer border ${
              isFocus
                ? "bg-white/6 hover:bg-white/12 text-white/80 border-white/10"
                : "bg-white/80 hover:bg-white text-slate-700 border-slate-900/8"
            }`}
          >
            {showHotspots ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showHotspots ? "纯享画面" : "显示入口"}</span>
          </button>

          {/* 简历 */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-[background-color,border-color,color] duration-200 ease-[var(--ease-out)] border ${
              isFocus
                ? "bg-white/6 hover:bg-white/12 text-white/85 border-white/10"
                : "bg-white/80 hover:bg-white text-slate-700 border-slate-900/8"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>简历</span>
          </a>

          <span
            className={`hidden sm:inline-block px-2.5 py-1 font-mono text-xs ${
              isFocus ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {clock}
          </span>
        </div>
      </header>

      {/* 主舞台：无粗黑框的 16:9 精致摄影级画框 */}
      <main className="flex-1 flex flex-col items-center justify-center px-3 pb-6 sm:px-6">
        <div
          className={`relative w-full max-w-[1320px] aspect-[16/9] rounded-2xl sm:rounded-[28px] overflow-hidden select-none transition-[box-shadow,background-color] duration-500 ease-[var(--ease-out)] ${
            isFocus
              ? "ring-1 ring-white/12 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)] bg-[#1B202C]"
              : "ring-1 ring-slate-900/10 shadow-[0_28px_70px_-20px_rgba(120,90,40,0.22)] bg-[#F5EFE0]"
          }`}
        >
          {/* 1. 晴天自然醒底图 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/desk-day.jpg"
            alt="Lulu's Sunny Y2K Desk"
            draggable={false}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[var(--ease-out)] ${
              isFocus ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* 2. 月夜开灯认真搞 AI 底图 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/desk-night.jpg"
            alt="Lulu's Late-Night Focus Desk"
            draggable={false}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[var(--ease-out)] ${
              isFocus ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* 3. 中央活的 CRT 屏幕（精准贴合黑色内框） */}
          <div
            style={{
              left: "38.8%",
              top: "36.9%",
              width: "22.4%",
              height: "30.8%",
            }}
            className="absolute rounded-[8px] overflow-hidden flex flex-col justify-between p-2.5 sm:p-4 text-sky-100 bg-[#081530]/65 backdrop-blur-[1px] border border-sky-400/20 shadow-[inset_0_0_24px_rgba(56,189,248,0.22)]"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.45) 3px)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-sky-300/90">
              <span>LULU_LIU // OS</span>
              <span className="flex items-center gap-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-emerald-400 ${
                    prefersReducedMotion ? "" : "animate-pulse"
                  }`}
                />
                ONLINE
              </span>
            </div>

            <div className="relative z-10 my-auto">
              <AnimatePresence mode="wait">
                {hoveredSpot ? (
                  <motion.div
                    key={hoveredSpot.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE_OUT }}
                  >
                    <div className="text-[9px] sm:text-[11px] font-mono text-amber-300 mb-1">
                      {hoveredSpot.crtTag}
                    </div>
                    <div className="text-[11px] sm:text-sm font-bold leading-snug text-white">
                      {getSpotCrtDesc(hoveredSpot)}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={mode}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  >
                    <div className="inline-block px-1.5 py-0.5 rounded bg-sky-400/20 border border-sky-300/30 text-[8px] sm:text-[10px] font-mono text-sky-200 mb-1.5">
                      {isFocus ? "🌙 FOCUS_MODE" : "☀️ CHILL_MODE"}
                    </div>
                    <h2 className="text-xs sm:text-base md:text-lg font-bold tracking-tight text-white leading-tight">
                      你好，我是刘露露
                    </h2>
                    <p className="hidden sm:block text-[10px] md:text-xs text-sky-200/85 mt-1 leading-relaxed">
                      {isFocus
                        ? "设计出身，正在模型与产品交界处打磨顺手的 AI。"
                        : "想做厉害的 AI 产品，也想每天睡到自然醒。"}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-sky-300/80">
              <span className="truncate">点台灯切昼夜 · 点物件探索</span>
              <span className="hidden md:inline shrink-0 ml-1">v3.2</span>
            </div>
          </div>

          {/* 4. 桌面呼吸热点（昼夜机关带暖金微光描边，与应用窗口区分） */}
          {HOTSPOTS.map((spot, idx) => {
            const isEnvToggle = spot.action === "toggle-mode";
            return (
              <motion.button
                key={spot.id}
                onClick={() => handleSpotClick(spot)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHoveredSpot(spot);
                }}
                onPointerLeave={() => setHoveredSpot(null)}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 3.2 + (idx % 3) * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                className="hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 items-center cursor-pointer group z-20"
              >
                {showHotspots ? (
                  <span
                    className={`hover-capsule flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md text-xs font-medium whitespace-nowrap ${
                      isEnvToggle
                        ? isFocus
                          ? "bg-slate-900/75 hover:bg-slate-900/95 text-amber-100 border border-amber-300/50 shadow-[0_0_18px_rgba(251,191,36,0.28)]"
                          : "bg-slate-900/70 hover:bg-slate-900/90 text-sky-50 border border-sky-300/55 shadow-[0_0_18px_rgba(56,189,248,0.28)]"
                        : "bg-slate-900/65 hover:bg-slate-900/90 text-white/95 border border-white/20 shadow-[0_8px_20px_rgba(0,0,0,0.28)]"
                    }`}
                  >
                    <span>{spot.emoji}</span>
                    <span>{getSpotLabel(spot)}</span>
                  </span>
                ) : (
                  <span className="hover-capsule relative flex h-5 w-5 items-center justify-center">
                    {!prefersReducedMotion && (
                      <span
                        className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                          isEnvToggle ? "bg-amber-300/85" : "bg-white/60"
                        }`}
                      />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2.5 w-2.5 shadow-[0_0_10px_rgba(255,255,255,0.9)] ${
                        isEnvToggle ? "bg-amber-200" : "bg-white"
                      }`}
                    />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* 移动端快捷 Dock */}
        <div className="grid grid-cols-3 gap-2.5 w-full max-w-[1320px] mt-4 sm:hidden">
          {[
            { id: "about" as WindowId, emoji: "🐮", label: "关于露露" },
            { id: "works" as WindowId, emoji: "📓", label: "作品画廊" },
            { id: "ailab" as WindowId, emoji: "📻", label: "AI 实验室" },
            { id: "daily" as WindowId, emoji: "💙", label: "养成日常" },
            { id: "compass" as WindowId, emoji: "🧭", label: "松弛签" },
            { id: "gallery" as WindowId, emoji: "🐱", label: "灵感相册" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => openApp(item.id)}
              className={`flex flex-col items-center justify-center py-3 rounded-xl text-xs font-medium border transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] ${
                isFocus
                  ? "bg-white/8 border-white/10 text-white/90"
                  : "bg-white border-slate-900/8 text-slate-800 shadow-sm"
              }`}
            >
              <span className="text-lg mb-0.5">{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </main>

      {/* 6 个精致轻复古弹窗 */}
      <AnimatePresence>
        {openWindows.includes("about") && (
          <RetroWindow
            key="about"
            title="ABOUT_LULU.EXE"
            badge="PROFILE"
            accentColor="#F59E0B"
            zIndex={40 + zOrder.indexOf("about")}
            initialOffset={{ x: -30, y: -20 }}
            onClose={() => closeApp("about")}
            onFocus={() => focusApp("about")}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-100/80 border border-amber-200 flex items-center justify-center text-2xl shrink-0">
                  🐮
                </div>
                <div>
                  <h3 className="font-semibold text-base text-slate-900">刘露露 / 勇敢牛牛</h3>
                  <p className="text-xs text-slate-500">
                    字节跳动模型运营 · UI &amp; 工业设计出身
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                本科产品设计（UI 交互视觉），研究生工业设计（汽车内饰与智能座舱）。现在混迹在 AI 模型与产品的交界处，喜欢把好看的东西做实用，把复杂的 AI 做顺手。
              </p>
              <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3.5 space-y-1.5">
                <div className="text-[11px] font-mono font-semibold text-slate-400">
                  {"// 一些真实的反差感"}
                </div>
                {CONTRASTS.map((line, i) => (
                  <p key={i} className="text-xs text-slate-600 leading-relaxed">
                    • {line}
                  </p>
                ))}
              </div>

              <AnimatePresence>
                {showWechatQr && (
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                    className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex items-center gap-3.5 shadow-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/wechat-qr.jpg"
                      alt="刘露露微信二维码"
                      className="w-24 h-24 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-slate-900">扫码加微信聊一聊</div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        欢迎交流 AI 产品、模型策略、独立开发或工作机会。
                      </p>
                      <a
                        href="mailto:henry135235@gmail.com"
                        className="inline-block text-[11px] font-mono text-sky-700 underline underline-offset-4"
                      >
                        henry135235@gmail.com
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                <Link
                  href="/about"
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4 transition-colors duration-150 ease-[var(--ease-out)]"
                >
                  完整关于页 →
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowWechatQr((v) => !v)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors duration-150 ease-[var(--ease-out)] cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>{showWechatQr ? "收起微信" : "微信"}</span>
                  </button>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors duration-150 ease-[var(--ease-out)]"
                  >
                    查看简历 PDF ↗
                  </a>
                </div>
              </div>
            </div>
          </RetroWindow>
        )}

        {openWindows.includes("works") && (
          <RetroWindow
            key="works"
            title="SELECTED_WORKS.APP"
            badge="3 PROJECTS"
            accentColor="#38BDF8"
            zIndex={40 + zOrder.indexOf("works")}
            initialOffset={{ x: 25, y: -10 }}
            onClose={() => closeApp("works")}
            onFocus={() => focusApp("works")}
          >
            <div className="space-y-3">
              {WORKS.map((work) => (
                <Link
                  key={work.id}
                  href={`${work.href}?from=home`}
                  className="group block rounded-xl border border-slate-200/80 hover:border-sky-300 bg-white p-4 shadow-sm transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                    <span>
                      {work.id} / {work.org}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">
                      {work.tag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-sm text-slate-900 group-hover:text-sky-700 transition-colors duration-150 ease-[var(--ease-out)]">
                      {work.title}
                    </h3>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 shrink-0 transition-colors duration-150 ease-[var(--ease-out)]" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                    {work.summary}
                  </p>
                  <p className="text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                    ✦ {work.highlight}
                  </p>
                  <div className="mt-2.5 flex items-center justify-end text-[11px] font-medium text-sky-700">
                    查看完整 Case Study ↗
                  </div>
                </Link>
              ))}
              <div className="pt-1 text-right">
                <Link
                  href="/projects"
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 underline underline-offset-4 transition-colors duration-150 ease-[var(--ease-out)]"
                >
                  浏览全部项目与经历 →
                </Link>
              </div>
            </div>
          </RetroWindow>
        )}

        {openWindows.includes("ailab") && (
          <RetroWindow
            key="ailab"
            title="AI_LAB_RADIO.WAV"
            badge="PLAYGROUND"
            accentColor="#F472B6"
            zIndex={40 + zOrder.indexOf("ailab")}
            initialOffset={{ x: 40, y: 20 }}
            onClose={() => closeApp("ailab")}
            onFocus={() => focusApp("ailab")}
          >
            <div className="space-y-3">
              <p className="text-xs font-mono text-pink-600">
                NOW PLAYING · 把脑子里的点子亲手做成能用的小玩具
              </p>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 space-y-2 shadow-sm">
                <div className="font-semibold text-sm text-slate-900">正在折腾的清单</div>
                <ul className="text-xs text-slate-600 space-y-2">
                  <li>⚡ 本地优先 AI 求职匹配与简历微调工作台</li>
                  <li>🤖 自动化风控归因 &amp; 策略生成 Agent 链路</li>
                  <li>🎨 用 Vibe Coding 重塑属于设计师自己的数字书桌</li>
                </ul>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200/60 p-3.5 text-xs text-amber-900">
                <strong>便利贴碎碎念：</strong>计划列了十条，先听首歌、喝口温水再启动也来得及。
              </div>
            </div>
          </RetroWindow>
        )}

        {openWindows.includes("daily") && (
          <RetroWindow
            key="daily"
            title="DAILY_STATS.ROM"
            badge="WELLNESS"
            accentColor="#34D399"
            zIndex={40 + zOrder.indexOf("daily")}
            initialOffset={{ x: -15, y: 25 }}
            onClose={() => closeApp("daily")}
            onFocus={() => focusApp("daily")}
          >
            <div className="space-y-3.5">
              <p className="text-xs text-slate-500 leading-relaxed">
                不激进，慢慢调养、稳扎稳打。哪怕有时候不想动，也会一次次重新开始。
              </p>
              {[
                { label: "力量训练 / 爬坡 / 体态", pct: "82%", color: "bg-sky-400" },
                { label: "每天多喝温水", pct: "90%", color: "bg-amber-400" },
                { label: "23:30 前按时睡觉", pct: "45%", color: "bg-rose-400" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{stat.label}</span>
                    <span className="font-mono text-slate-400">{stat.pct}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${stat.color}`}
                      style={{ width: stat.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </RetroWindow>
        )}

        {openWindows.includes("compass") && (
          <RetroWindow
            key="compass"
            title="COMPASS_NOTES.TXT"
            badge="GUESTBOOK"
            accentColor="#A78BFA"
            zIndex={40 + zOrder.indexOf("compass")}
            initialOffset={{ x: 10, y: -25 }}
            onClose={() => closeApp("compass")}
            onFocus={() => focusApp("compass")}
          >
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-center space-y-3 shadow-sm">
                <div className="text-[11px] font-mono text-purple-600 font-semibold">
                  🧭 今日松弛签
                </div>
                <p className="text-sm font-medium leading-relaxed text-slate-800">
                  “{fortune}”
                </p>
                <button
                  onClick={spinFortune}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer"
                >
                  <Sparkles
                    className={`w-3.5 h-3.5 ${
                      isSpinning && !prefersReducedMotion ? "animate-spin" : ""
                    }`}
                  />
                  <span>再抽一句</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    value={authorInput}
                    onChange={(e) => setAuthorInput(e.target.value)}
                    placeholder="昵称"
                    className="w-24 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs outline-none focus:border-slate-400 transition-colors duration-150 ease-[var(--ease-out)]"
                  />
                  <input
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="留张小纸条..."
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs outline-none focus:border-slate-400 transition-colors duration-150 ease-[var(--ease-out)]"
                  />
                  <button
                    type="submit"
                    aria-label="发送便签"
                    className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
                <p className="text-[11px] text-slate-400">
                  本地便签墙 · 写下的小纸条会自动保存在你当前浏览器里
                </p>
              </div>

              <div className="space-y-2">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    style={{ backgroundColor: n.color }}
                    className="p-3 rounded-xl text-xs text-slate-800"
                  >
                    <span className="font-semibold mr-1.5">{n.author}:</span>
                    <span>{n.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </RetroWindow>
        )}

        {openWindows.includes("gallery") && (
          <RetroWindow
            key="gallery"
            title="MY_GALLERY.IMG"
            badge="FAVORITES"
            accentColor="#FB923C"
            zIndex={40 + zOrder.indexOf("gallery")}
            initialOffset={{ x: -20, y: 15 }}
            onClose={() => closeApp("gallery")}
            onFocus={() => focusApp("gallery")}
          >
            <div className="space-y-3.5">
              <p className="text-xs text-slate-500 leading-relaxed">
                工作之外给灵感充电的角落：Y2K 视觉海报、海边光线、毛茸茸小猫和写方案时的循环歌单。
              </p>

              {/* 实景精选两张卡片 */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="/images/lulu-poster.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-sm transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] hover:border-amber-300 hover:shadow-md"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/lulu-poster.jpg"
                      alt="Lulu Y2K 个人作品集海报"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="font-semibold text-xs text-slate-900">🎀 Y2K 个人海报</div>
                    <div className="text-[11px] text-slate-500">书桌墙面同款高清原图 ↗</div>
                  </div>
                </a>

                <Link
                  href="/about"
                  className="group rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-sm transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out)] hover:border-amber-300 hover:shadow-md"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/lulu-portrait.jpeg"
                      alt="刘露露个人照片"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="font-semibold text-xs text-slate-900">📸 日常留影</div>
                    <div className="text-[11px] text-slate-500">进入完整关于页 →</div>
                  </div>
                </Link>
              </div>

              {/* 灵感关键词卡片 */}
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { title: "🐱 桌面小猫", note: "紫色爱心相框里的常驻嘉宾" },
                  { title: "🌊 海边旅行", note: "晴天看海与温柔日落最治愈" },
                  { title: "🎬 私藏动画", note: "清新治愈系色彩与分镜爱好者" },
                  { title: "💿 K-POP 单曲循环", note: "画原型和写策略时的最佳 BGM" },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-1 shadow-sm"
                  >
                    <div className="font-semibold text-xs text-slate-900">{card.title}</div>
                    <div className="text-[11px] text-slate-500">{card.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </RetroWindow>
        )}
      </AnimatePresence>
    </div>
  );
}
