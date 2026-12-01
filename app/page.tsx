import type { Metadata } from "next";
import Link from "next/link";

import { CapabilityEvidence } from "@/components/CapabilityEvidence";
import { ContactPanel } from "@/components/ContactPanel";
import { FeaturedProjectCard } from "@/components/FeaturedProjectCard";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { about, careerExperiences, featuredProjects } from "@/data/siteContent";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="section-block capability-section">
        <div className="container">
          <SectionHeading
            eyebrow="01 / THINKING"
            title="做 AI 产品时，我习惯先看这四件事"
            description="从画界面到搭模型工作流，工具一直在换，但拆解问题的直觉和审美要求没变。"
          />
          <CapabilityEvidence />
        </div>
      </section>

      <section id="projects" className="section-block section-anchor">
        <div className="container">
          <SectionHeading
            eyebrow="02 / SELECTED WORKS"
            title="近期做过的三个 AI 项目"
            description="有给自己写的小工具，也有大厂真实业务里的模型与评测实践。"
            action={
              <Link href="/projects" className="text-link">
                全部项目 ↗
              </Link>
            }
          />
          <div className="featured-project-grid">
            {featuredProjects.map((project) => (
              <FeaturedProjectCard key={project.slug} project={project} source="home" />
            ))}
          </div>
        </div>
      </section>

      <section className="section-block about-preview-section">
        <div className="container about-preview-grid">
          <div>
            <SectionHeading eyebrow="03 / ABOUT" title="从画设计稿，到和 AI 模型打交道" />
            <p className="about-preview-lead">{about.intro}</p>
            <p>{about.story[1]}</p>
            <Link href="/about" className="text-link">
              更多经历 ↗
            </Link>
          </div>
          <div className="career-rail">
            {careerExperiences.slice(0, 3).map((item) => (
              <article key={item.company}>
                <span>{item.period}</span>
                <h3>
                  {item.company} · {item.role}
                </h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-block section-last section-anchor">
        <div className="container">
          <SectionHeading eyebrow="04 / SAY HI" title="聊设计、聊 AI，或随便打个招呼" />
          <ContactPanel />
        </div>
      </section>
    </>
  );
}
