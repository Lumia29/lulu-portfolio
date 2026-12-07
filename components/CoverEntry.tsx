"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CoverEntryProps {
  onEnter: () => void;
  onJumpToWindow: (id: "about" | "works") => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

const WELCOME_HINT = "嗨～戳戳我试试，或按下方进入书桌 🥛";

const BOOP_LINES = [
  "点下面进去看看我的书桌呀 🥛",
  "别戳啦，头发要乱了 🐮",
  "今天也在认真搞 AI（和想早睡）",
  "欢迎光临 Lulu.OS ✨",
];

// 精确测量自裁剪后的 public/images/peeking-cow-girl-eyes-blank.png（966x729）眼眶位置
const EYE_SOCKETS = [
  { id: "left-eye", left: "32.6%", top: "72.8%", width: "11.4%", height: "13.8%" },
  { id: "right-eye", left: "55.8%", top: "72.8%", width: "11.4%", height: "13.8%" },
];

export function CoverEntry({ onEnter, onJumpToWindow }: CoverEntryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [boopCount, setBoopCount] = useState(0);
  const [bubbleText, setBubbleText] = useState<string | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);

  const welcomeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blinkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 归一化鼠标坐标：[-1, 1]
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 头部 3D 微微转动的阻尼弹簧
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.6 });

  // 眼珠转动的弹簧（比转头更灵敏，模拟眼神先动、头部轻跟）
  const eyeSpringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.35 });
  const eyeSpringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.35 });

  // 3D 面向转动
  const rotateY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const rotateX = useTransform(smoothY, [-1, 1], [8, -6]);
  const shiftX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const shiftY = useTransform(smoothY, [-1, 1], [-3, 4]);

  // 瞳孔在眼眶内的活动范围（单位：px，限制在眼白边界内）
  const pupilX = useTransform(eyeSpringX, [-1, 1], [-4.5, 4.5]);
  const pupilY = useTransform(eyeSpringY, [-1, 1], [-3.5, 4]);

  // 背景环境光同步微移
  const glowX = useTransform(smoothX, [-1, 1], [-40, 40]);
  const glowY = useTransform(smoothY, [-1, 1], [-25, 25]);

  // 仅在非减弱动态且支持精细指针（鼠标/触控板）的设备上启用追踪
  useEffect(() => {
    if (prefersReducedMotion) {
      mouseX.set(0);
      mouseY.set(0);
      return;
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  // 自然定时眨眼（减弱动态下关闭自动眨眼）
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setIsBlinking(true);
      if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
      blinkTimerRef.current = setTimeout(() => setIsBlinking(false), 140);
    }, 3800);

    return () => {
      clearInterval(interval);
      if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
    };
  }, [prefersReducedMotion]);

  // 初次进入封面 1.4s 后轻冒一次欢迎气泡，引导陌生访客发现可戳彩蛋
  useEffect(() => {
    welcomeTimerRef.current = setTimeout(() => {
      setBubbleText(WELCOME_HINT);
      bubbleTimerRef.current = setTimeout(() => {
        setBubbleText(null);
      }, 2800);
    }, 1400);

    return () => {
      if (welcomeTimerRef.current) clearTimeout(welcomeTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
    };
  }, []);

  // 连续点击可中断：每次点击清理旧 timer，避免前一次延迟把新气泡提前关掉
  const handleBoop = () => {
    if (welcomeTimerRef.current) {
      clearTimeout(welcomeTimerRef.current);
      welcomeTimerRef.current = null;
    }

    const nextCount = boopCount + 1;
    setBoopCount(nextCount);
    setBubbleText(BOOP_LINES[(nextCount - 1) % BOOP_LINES.length]);

    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => {
      setBubbleText(null);
    }, 2400);

    if (!prefersReducedMotion) {
      setIsBlinking(true);
      if (blinkTimerRef.current) clearTimeout(blinkTimerRef.current);
      blinkTimerRef.current = setTimeout(() => {
        setIsBlinking(false);
      }, 160);
    }
  };

  return (
    <motion.section
      key="cover-entry"
      initial={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
      transition={{
        duration: prefersReducedMotion ? 0.22 : 0.55,
        ease: EASE_DRAWER,
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1B202C] text-[#F4F1EA] overflow-hidden select-none"
    >
      {/* 随鼠标轻移的环境光晕 */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: glowX, y: glowY }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(circle at 50% 60%, rgba(96, 165, 250, 0.11) 0%, rgba(27, 32, 44, 0) 56%)",
          }}
        />
      </motion.div>

      {/* 顶部极简透明文字导航 */}
      <header className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 py-7 flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-sm tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
          <span className="font-medium text-white/90">Lulu Liu</span>
        </div>

        <nav className="flex items-center gap-6 sm:gap-8 text-xs sm:text-sm text-white/60">
          <button
            onClick={() => onJumpToWindow("works")}
            className="text-white/60 hover:text-white transition-colors duration-200 ease-[var(--ease-out)] cursor-pointer"
          >
            Works
          </button>
          <button
            onClick={() => onJumpToWindow("about")}
            className="text-white/60 hover:text-white transition-colors duration-200 ease-[var(--ease-out)] cursor-pointer"
          >
            About
          </button>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="text-white/60 hover:text-white transition-colors duration-200 ease-[var(--ease-out)]"
          >
            Resume
          </a>
        </nav>
      </header>

      {/* 中央叙事排版 + 眼珠追踪奶牛少女 */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center -mt-4">
        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.04, ease: EASE_OUT }}
          className="text-[11px] sm:text-xs font-mono tracking-[0.22em] uppercase text-white/45 mb-4"
        >
          AI PRODUCT · INDUSTRIAL &amp; UI DESIGN
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.09, ease: EASE_OUT }}
          className="text-4xl sm:text-6xl md:text-[64px] font-serif font-normal tracking-tight text-white/95 leading-[1.12] max-w-2xl"
        >
          Design, AI &amp;
          <br />A Quiet Desk.
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14, ease: EASE_OUT }}
          className="mt-4 text-xs sm:text-sm text-white/55 max-w-md leading-relaxed"
        >
          刘露露的个人数字书桌——在模型与产品的交界处，慢慢搭一个顺手又松弛的小世界。
        </motion.p>

        {/* 探头奶牛少女（3D 视差转头 + 眼珠追踪） */}
        <div
          className="relative mt-8 sm:mt-10 w-full max-w-[460px] flex flex-col items-center"
          style={{ perspective: 900 }}
        >
          {/* 首次轻引导 / 点击触发的小气泡彩蛋 */}
          <AnimatePresence mode="wait">
            {bubbleText && (
              <motion.div
                key={bubbleText}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 6, scale: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 6, scale: 0.94 }
                }
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="absolute -top-10 z-20 px-3.5 py-1.5 rounded-full bg-white/95 text-slate-800 text-xs font-medium shadow-lg pointer-events-none whitespace-nowrap"
              >
                {bubbleText}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: isButtonHovered ? -6 : 0,
                    scale: isButtonHovered ? 1.03 : 1,
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.25, ease: EASE_OUT }
                : { type: "spring", duration: 0.45, bounce: 0.18 }
            }
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    x: shiftX,
                    y: shiftY,
                    transformOrigin: "50% 88%",
                    transformStyle: "preserve-3d",
                  }
            }
            whileTap={prefersReducedMotion ? undefined : { scaleX: 1.05, scaleY: 0.95 }}
            onClick={handleBoop}
            title="点我试试"
            className="relative w-[220px] sm:w-[270px] -mb-[10px] z-10 cursor-pointer"
          >
            {/* 呼吸浮动层（底图 + 眼睛绑定在一起，避免错位） */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/peeking-cow-girl-eyes-blank.png"
                alt="Lulu Peeking"
                draggable={false}
                className="w-full h-auto block object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
              />

              {/* 左右眼珠追踪层 */}
              {EYE_SOCKETS.map((eye) => (
                <div
                  key={eye.id}
                  style={{
                    left: eye.left,
                    top: eye.top,
                    width: eye.width,
                    height: eye.height,
                  }}
                  className="pointer-events-none absolute rounded-full overflow-hidden flex items-center justify-center"
                >
                  {/* 紫蓝渐变立体瞳孔 */}
                  <motion.div
                    style={prefersReducedMotion ? undefined : { x: pupilX, y: pupilY }}
                    animate={{ scaleY: isBlinking ? 0.08 : 1 }}
                    transition={{ duration: 0.1, ease: EASE_OUT }}
                    className="relative w-[74%] h-[74%] rounded-full shadow-[inset_0_2px_4px_rgba(15,10,40,0.65)]"
                  >
                    {/* 虹膜底色 */}
                    <div
                      className="w-full h-full rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 62%, #7C73E6 0%, #3E3678 52%, #1D183F 100%)",
                      }}
                    />
                    {/* 中央深色瞳仁 */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44%] h-[44%] rounded-full bg-[#15112E]/90" />
                    {/* 主高光点 */}
                    <div className="absolute left-[18%] top-[16%] w-[30%] h-[30%] rounded-full bg-white/95" />
                    {/* 次高光点 */}
                    <div className="absolute right-[18%] bottom-[18%] w-[14%] h-[14%] rounded-full bg-white/80" />
                  </motion.div>

                  {/* 眨眼时的肤色上眼皮遮罩 */}
                  <motion.div
                    initial={false}
                    animate={{ y: isBlinking ? "0%" : "-105%" }}
                    transition={{ duration: 0.1, ease: EASE_OUT }}
                    className="absolute inset-0 bg-[#F3D5C1] border-b-2 border-[#3A2724]"
                  />
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* 细水平分隔线 */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* 暖琥珀色克制按钮（悬停仅在精细指针设备触发奶牛少女探头 + 抬升） */}
          <motion.button
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2, ease: EASE_OUT }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setIsButtonHovered(true);
            }}
            onPointerLeave={() => setIsButtonHovered(false)}
            onClick={onEnter}
            className="hover-lift mt-8 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#E88D4F] hover:bg-[#F09A5E] text-[#181B24] text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase shadow-[0_10px_30px_rgba(232,141,79,0.28)] cursor-pointer"
          >
            <span>Enter My Desk</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* 底部极简注脚 */}
      <footer className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 py-5 flex items-center justify-between text-[11px] font-mono text-white/30">
        <span>SHANGHAI / BEIJING</span>
        <span>CLICK TO EXPLORE · LULU.OS</span>
      </footer>
    </motion.section>
  );
}
