"use client";

import React from "react";
import Image from "next/image";

export function StippledWave({ position }: { position: "top" | "bottom" }) {
  if (position === "top") {
    return (
      <div
        aria-hidden="true"
        className="relative w-full h-[180px] md:h-[250px] -mt-[68px] overflow-hidden pointer-events-none select-none"
      >
        <div className="absolute inset-0 animate-wave-drift">
          <Image
            src="/images/cover-fold-desk-v2.webp"
            alt=""
            width={1440}
            height={480}
            priority
            className="hidden md:block w-full h-full object-cover object-center dark:opacity-75 dark:contrast-125"
          />
          <Image
            src="/images/cover-fold-phone-v2.webp"
            alt=""
            width={780}
            height={400}
            priority
            className="block md:hidden w-full h-full object-cover object-center dark:opacity-75 dark:contrast-125"
          />
        </div>
        {/* Fade wave seamlessly into the shell surface */}
        <div
          className="absolute inset-x-0 bottom-0 h-[92px]"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, var(--bg-shell) 100%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-[240px] md:h-[310px] overflow-hidden pointer-events-none select-none"
    >
      <div className="absolute inset-0 rotate-180 scale-105 animate-wave-drift">
        <Image
          src="/images/cover-fold-desk-v2.webp"
          alt=""
          width={1440}
          height={480}
          className="hidden md:block w-full h-full object-cover object-center dark:opacity-75 dark:contrast-125"
        />
        <Image
          src="/images/cover-fold-phone-v2.webp"
          alt=""
          width={780}
          height={400}
          className="block md:hidden w-full h-full object-cover object-center dark:opacity-75 dark:contrast-125"
        />
      </div>
      {/* Top fade from shell into bottom wave */}
      <div
        className="absolute inset-x-0 top-0 h-[120px]"
        style={{
          background: "linear-gradient(to bottom, var(--bg-shell) 0%, transparent 100%)",
        }}
      />
      {/* Subtle bottom mist so footer copy stays readable */}
      <div
        className="absolute inset-x-0 bottom-0 h-[84px]"
        style={{
          background: "linear-gradient(to top, var(--bg-shell) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
