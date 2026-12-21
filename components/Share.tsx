"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

export default function Share() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  // Share the generic link, not the personalised one with this guest's name
  const shareUrl = () => window.location.origin;

  const shareWhatsapp = () => {
    const text = encodeURIComponent(`${t.shareText}\n${shareUrl()}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked; nothing else to do
    }
  };

  return (
    <section className="section pb-8">
      <h2 className="section-title">{t.shareTitle}</h2>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={shareWhatsapp} className="btn-primary">
          {t.shareWhatsapp}
        </button>
        <button type="button" onClick={copy} className="btn-outline">
          {copied ? t.copied : t.copyLink}
        </button>
      </div>
    </section>
  );
}
