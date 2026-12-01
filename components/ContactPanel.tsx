import Image from "next/image";

import { contact, resumeIsPublic } from "@/data/siteContent";

function WechatCard({ mobileDisclosure = false }: { mobileDisclosure?: boolean }) {
  const qr = (
    <div className="wechat-qr-frame">
      <Image
        src={contact.wechatQr}
        alt="露露的微信二维码，扫码添加微信"
        width={884}
        height={868}
        className="wechat-qr-image"
      />
    </div>
  );

  if (mobileDisclosure) {
    return (
      <details className="wechat-mobile-disclosure">
        <summary>
          微信联系 <span aria-hidden="true">＋</span>
        </summary>
        <p>扫码加我微信，备注来意就好。</p>
        {qr}
      </details>
    );
  }

  return (
    <div className="wechat-inline">
      <div>
        <span className="section-eyebrow">WeChat</span>
        <strong>扫码加微信</strong>
        <p>聊设计、聊 AI，或只是认识一下都很欢迎。</p>
      </div>
      {qr}
    </div>
  );
}

export function ContactPanel({ page = false }: { page?: boolean }) {
  return (
    <div className={`contact-layout ${page ? "is-page" : ""}`}>
      <article className="contact-card surface-card">
        <span className="section-eyebrow">Say Hello</span>
        <h3>欢迎来信，聊聊有趣的项目或想法。</h3>
        <p>
          无论是设计、AI 产品与评测交流，还是合作机会，随时可以给我发邮件。
        </p>
        <a className="contact-email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <div className="contact-actions">
          <a href={`mailto:${contact.email}`} className="button button-primary">
            写封邮件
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
        <WechatCard mobileDisclosure />
      </article>
      <aside className="wechat-card surface-card">
        <WechatCard />
      </aside>
    </div>
  );
}
