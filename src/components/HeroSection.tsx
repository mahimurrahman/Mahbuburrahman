"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_PROFILE } from "@/lib/data";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor" aria-hidden="true">
      <path d="M7.5 11.2c1.1 0 1.7-.6 1.7-1.5s-.6-1.4-1.7-1.4H4.7v2.9h2.8zm.3 4.5c1.2 0 1.9-.6 1.9-1.6 0-1-.7-1.6-1.9-1.6H4.7v3.2h3.1zM2 6.2h5.9c2.2 0 3.7 1.1 3.7 3 0 1.2-.6 2.1-1.6 2.5 1.3.4 2.1 1.4 2.1 2.9 0 2.1-1.6 3.3-4.1 3.3H2V6.2zm12.8 1.4h5v1.3h-5V7.6zm2.6 2.2c2.7 0 4.4 1.9 4.4 4.8v.6h-6.6c.2 1.2 1 1.9 2.3 1.9.9 0 1.6-.4 2-1h2.1c-.5 1.7-2 2.7-4.1 2.7-2.8 0-4.6-1.8-4.6-4.5s1.8-4.5 4.5-4.5zm-2.1 3.6h4.2c-.2-1.1-.9-1.8-2.1-1.8-1.1 0-1.9.7-2.1 1.8z" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.79-.17-2 .04-2.86.18-.78 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.16-.83 3.36-.24 1 .5 1.82 1.49 1.82 1.79 0 3.17-1.89 3.17-4.62 0-2.41-1.73-4.1-4.2-4.1-2.86 0-4.54 2.15-4.54 4.37 0 .87.33 1.8.75 2.3.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.27-.59-2.06-2.45-2.06-3.94 0-3.21 2.33-6.16 6.72-6.16 3.53 0 6.27 2.51 6.27 5.87 0 3.51-2.21 6.33-5.28 6.33-1.03 0-2-.54-2.33-1.17l-.63 2.41c-.23.88-.85 1.98-1.27 2.65.96.3 1.98.46 3.03.46 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function HeroSection() {
  const [dhakaTime, setDhakaTime] = useState("Dhaka · BDT");
  const [hireOpen, setHireOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const hireWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setDhakaTime(`BDT ${formatted}`);
      } catch {
        setDhakaTime("Dhaka · BDT");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!hireOpen) return;
    const onDown = (e: MouseEvent) => {
      if (hireWrapRef.current && !hireWrapRef.current.contains(e.target as Node)) {
        setHireOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHireOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [hireOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1600);
  };

  return (
    <section className="shell-inset pt-[20px] pb-[44px]">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-[14px]">
        <div className="flex items-start gap-[18px] md:gap-[20px]">
          <Image
            src={SITE_PROFILE.avatar}
            alt={SITE_PROFILE.fullName}
            width={100}
            height={100}
            priority
            className="w-[80px] h-[80px] md:w-[96px] md:h-[96px] rounded-[4px] object-cover shrink-0 border border-[var(--border-hairline)] bg-white animate-media-in"
          />
          <div className="pt-[2px]">
            <div className="flex items-baseline gap-[8px] flex-wrap">
              <h1 className="text-[24px] md:text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]">
                {SITE_PROFILE.fullName}
              </h1>
            </div>
            <p className="mt-[4px] text-[15px] text-[var(--text-secondary)]">
              {SITE_PROFILE.role}
            </p>
            <p className="mt-[4px] inline-flex items-center gap-[5px] text-[13px] text-[var(--text-muted)]">
              <MapPin className="w-[13px] h-[13px] shrink-0" aria-hidden="true" />
              <span>{SITE_PROFILE.location}</span>
            </p>
          </div>
        </div>

        {/* Availability + Live Dhaka Time */}
        <div className="flex md:flex-col items-center md:items-end justify-between gap-[8px] md:h-[96px] pt-[2px]">
          <div className="inline-flex items-center gap-[7px] text-[13px] font-medium text-[var(--text-primary)]">
            <span
              className="w-[6px] h-[6px] rounded-full bg-[#2c7a4b]"
              aria-hidden="true"
            />
            <span>{SITE_PROFILE.availability}</span>
          </div>
          <div className="font-mono text-[12.5px] text-[var(--text-muted)] tabular-nums tracking-[-0.01em]">
            {dhakaTime}
          </div>
        </div>
      </div>

      {/* About */}
      <div
        id="about"
        className="mt-[32px] scroll-mt-[88px] space-y-[9px] text-[15px] leading-[1.65] text-[var(--text-primary)] animate-section-in"
      >
        <h2 className="sr-only">About</h2>
        {SITE_PROFILE.about.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>

      {/* Contact & Hire me Popover */}
      <div
        id="contact"
        className="mt-[28px] flex flex-wrap items-center gap-[4px] sm:gap-[8px] animate-section-in"
        style={{ animationDelay: "70ms" }}
      >
        <h2 className="sr-only">Contact</h2>

        <div ref={hireWrapRef} className="relative">
          <button
            type="button"
            aria-expanded={hireOpen}
            aria-controls="hire-me-popover"
            onClick={() => setHireOpen((prev) => !prev)}
            className="hire-pill inline-flex items-center gap-[6px] h-[36px] px-[14px] sm:px-[16px] text-[13.5px] font-medium cursor-pointer"
          >
            <span>Hire me</span>
            <ArrowUpRight className="w-[13.5px] h-[13.5px] transition-transform duration-200" aria-hidden="true" />
          </button>

          {hireOpen && (
            <div
              id="hire-me-popover"
              role="dialog"
              aria-labelledby="hire-title"
              className="absolute left-0 top-[44px] z-30 w-[308px] sm:w-[336px] rounded-[12px] border border-[var(--border-strong)] bg-[var(--bg-shell)] p-[16px] shadow-[0_18px_44px_rgba(0,0,0,0.14)] origin-top-left animate-section-in"
            >
              <h3 id="hire-title" className="text-[14.5px] font-medium text-[var(--text-primary)]">
                Have a brand or illustration project?
              </h3>
              <p className="mt-[5px] text-[13px] leading-[1.5] text-[var(--text-secondary)]">
                Available for brand identity, editorial print publications, Bangla typography, and bespoke illustration commissions.
              </p>
              <div className="mt-[12px] flex flex-wrap items-center gap-[8px]">
                <a
                  href={`mailto:${SITE_PROFILE.email}?subject=Project%20inquiry%20for%20Mahbubur%20Rahman`}
                  className="inline-flex items-center gap-[5px] h-[32px] px-[12px] rounded-full bg-[var(--text-primary)] text-[var(--bg-shell)] text-[12.5px] font-medium hover:opacity-90 transition-opacity"
                >
                  <span>Email me</span>
                  <ArrowUpRight className="w-[12px] h-[12px]" aria-hidden="true" />
                </a>
                <a
                  href={SITE_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-[5px] h-[32px] px-[12px] rounded-full border border-[var(--border-strong)] text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <MessageCircle className="w-[12.5px] h-[12.5px]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setHireOpen(false)}
                  className="h-[32px] px-[10px] rounded-full text-[12.5px] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  Close
                </button>
              </div>
              <div className="mt-[12px] pt-[10px] border-t border-[var(--border-hairline)] space-y-[6px]">
                <div className="flex items-center justify-between gap-[8px]">
                  <a
                    href={`mailto:${SITE_PROFILE.email}`}
                    className="text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] truncate"
                  >
                    {SITE_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="w-[28px] h-[28px] rounded-[6px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="w-[13.5px] h-[13.5px] text-[#2c7a4b]" />
                    ) : (
                      <Copy className="w-[13.5px] h-[13.5px]" />
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between gap-[8px]">
                  <a
                    href={`tel:${SITE_PROFILE.phoneRaw}`}
                    className="inline-flex items-center gap-[5px] font-mono text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <Phone className="w-[11.5px] h-[11.5px]" aria-hidden="true" />
                    <span>{SITE_PROFILE.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Verified Social & Direct Contact Links ONLY */}
        <div className="flex items-center gap-[2px] sm:gap-[4px] ml-[2px]">
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            aria-label="Email art.mahbub@gmail.com"
            title="Email art.mahbub@gmail.com"
            className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.08)] dark:hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-200"
          >
            <Mail className="w-[15.5px] h-[15.5px]" />
          </a>
          <a
            href="https://www.linkedin.com/in/mahbuburrahmanart/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.08)] dark:hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-200"
          >
            <LinkedInIcon />
          </a>
          <a
            href="https://www.behance.net/mahbub_rahman"
            target="_blank"
            rel="noreferrer"
            aria-label="Behance"
            title="Behance"
            className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.08)] dark:hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-200"
          >
            <BehanceIcon />
          </a>
          <a
            href="https://www.pinterest.com/artmahbub/"
            target="_blank"
            rel="noreferrer"
            aria-label="Pinterest"
            title="Pinterest"
            className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.08)] dark:hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-200"
          >
            <PinterestIcon />
          </a>
          <a
            href="http://facebook.com/mahbub.rahman111"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            title="Facebook"
            className="w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] rounded-[8px] inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.08)] dark:hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-200"
          >
            <FacebookIcon />
          </a>
        </div>

        <span className="h-[16px] w-[1px] bg-[var(--border-hairline)] mx-[2px]" aria-hidden="true" />

        <a
          href={`tel:${SITE_PROFILE.phoneRaw}`}
          className="inline-flex items-center gap-[5px] h-[34px] px-[8px] sm:px-[10px] rounded-[8px] text-[13px] font-medium text-[var(--text-primary)] hover:bg-[rgba(20,20,20,0.08)] dark:hover:bg-[rgba(255,255,255,0.1)] transition-colors duration-200"
        >
          <Phone className="w-[13.5px] h-[13.5px] text-[var(--text-muted)]" aria-hidden="true" />
          <span className="hidden sm:inline font-mono text-[12px]">{SITE_PROFILE.phoneDisplay}</span>
          <span className="sm:hidden text-[12.5px]">Call</span>
        </a>
      </div>
    </section>
  );
}
