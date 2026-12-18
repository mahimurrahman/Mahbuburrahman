"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { SITE_PROFILE } from "@/lib/data";

export function Footer({ showWave = true }: { showWave?: boolean }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-[36px]">
      {showWave ? (
        <div className="relative">
          <div
            aria-hidden="true"
            className="relative w-full h-[260px] md:h-[340px] overflow-hidden pointer-events-none select-none"
          >
            <div className="shader-surface footer-wave-art absolute inset-0 -scale-y-100 scale-x-[1.03] opacity-55 dark:opacity-85">
              <img
                src="/images/cover-fold-desk-v2.webp"
                alt=""
                width={1440}
                height={480}
                className="hidden md:block w-full h-full object-cover object-center"
              />
              <img
                src="/images/cover-fold-phone-v2.webp"
                alt=""
                width={780}
                height={400}
                className="block md:hidden w-full h-full object-cover object-center"
              />
            </div>
            <div
              className="absolute inset-x-0 top-0 h-[230px]"
              style={{
                background: "linear-gradient(to bottom, var(--bg-shell) 12%, transparent 100%)",
              }}
            />
          </div>

          <div className="relative z-10 -mt-[46px] pb-[28px] shell-inset flex items-center justify-between text-[12.5px]">
            <span className="text-[var(--text-muted)]">{SITE_PROFILE.copyright}</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-[4px] font-medium text-[var(--text-primary)] hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-[12.5px] h-[12.5px]" />
            </button>
          </div>
        </div>
      ) : (
        <div className="border-t border-[var(--border-hairline)] py-[26px] shell-inset flex items-center justify-between text-[12.5px]">
          <span className="text-[var(--text-muted)]">{SITE_PROFILE.copyright}</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-[4px] font-medium text-[var(--text-primary)] hover:underline underline-offset-4 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-[12.5px] h-[12.5px]" />
          </button>
        </div>
      )}
    </footer>
  );
}
