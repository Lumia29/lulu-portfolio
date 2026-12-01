import Image from "next/image";

import { contact, resumeIsPublic } from "@/data/siteContent";

export function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker">DESIGN × AI · PERSONAL SITE</span>
          <h1>
            <span className="hero-greeting">你好，我是</span>
            <span className="hero-name">刘露露&nbsp;👋🏻</span>
          </h1>
          <p className="hero-positioning">
            设计出身，现在站在体验与 AI 模型的交界处。
          </p>
          <p className="hero-intro">
            学过 UI 交互与工业设计，目前在字节跳动做模型运营。日常和 AI 策略、工作流、AIGC 评测打交道，也喜欢把脑子里的点子亲手做成顺手的小工具。
          </p>
          <div className="identity-tags" aria-label="身份标签">
            <span>设计背景</span>
            <span>模型运营 &amp; AI 策略</span>
            <span>独立 AI 小工具</span>
          </div>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              看看最近在做什么
            </a>
            {resumeIsPublic ? (
              <a
                href={contact.resumeLink}
                className="button button-secondary"
                target="_blank"
                rel="noreferrer"
              >
                简历 PDF
              </a>
            ) : null}
          </div>
        </div>
        <div className="hero-portrait" aria-label="刘露露个人照片">
          <div className="hero-photo-frame">
            <Image
              src="/images/lulu-portrait.jpeg"
              alt="刘露露的个人照片"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 38vw"
              className="hero-photo"
            />
          </div>
          <div className="hero-portrait-note">
            <span>Currently</span>
            <strong>ByteDance · AI &amp; Design</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
