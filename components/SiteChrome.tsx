"use client";

import React from "react";
import { usePathname } from "next/navigation";

import { NavBar } from "@/components/NavBar";
import { ParallaxScene } from "@/components/ParallaxScene";
import { SiteFooter } from "@/components/SiteFooter";

export function SiteChrome({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return <main>{children}</main>;
  }

  return (
    <>
      <ParallaxScene />
      <div className="site-noise" />
      <div className="site-gradient site-gradient-a" />
      <div className="site-gradient site-gradient-b" />
      <NavBar />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
