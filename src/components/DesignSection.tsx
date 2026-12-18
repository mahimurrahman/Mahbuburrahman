"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DESIGNS, DesignItem } from "@/lib/data";

export function DesignMediaCard({
  item,
  className = "",
}: {
  item: DesignItem;
  className?: string;
}) {
  const inner = (
    <>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[var(--bg-subtle)]">
        <Image
          src={item.poster}
          alt={item.title}
          width={720}
          height={450}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-[10px] flex items-center justify-between gap-[8px]">
        <span className="text-[13px] text-[var(--text-secondary)] truncate group-hover:text-[var(--text-primary)] transition-colors">
          {item.title}
        </span>
        <span className="inline-flex items-center gap-[3px] text-[11.5px] text-[var(--text-muted)] shrink-0">
          <span>{item.year}</span>
          {!item.caseSlug && <ArrowUpRight className="w-[11px] h-[11px]" aria-hidden="true" />}
        </span>
      </div>
    </>
  );

  return (
    <article data-reveal="" className={`group shrink-0 ${className}`}>
      {item.caseSlug ? (
        <Link href={`/projects/${item.caseSlug}/`} className="block">
          {inner}
        </Link>
      ) : (
        <a
          href={item.behanceUrl}
          target="_blank"
          rel="noreferrer"
          className="block"
        >
          {inner}
        </a>
      )}
    </article>
  );
}

export function DesignSection() {
  const row1 = DESIGNS.filter((d) => d.row === 1);
  const row2 = DESIGNS.filter((d) => d.row === 2);

  return (
    <section id="design" className="shell-inset pt-[24px] pb-[56px] scroll-mt-[84px]">
      <div className="flex items-baseline justify-between mb-[22px]" data-reveal="">
        <h2 className="text-[22px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
          Design
        </h2>
        <Link
          href="/designs/"
          className="inline-flex items-center gap-[4px] text-[13.5px] text-[var(--text-primary)] hover:underline underline-offset-4"
        >
          <span>View all</span>
          <ArrowRight className="w-[13.5px] h-[13.5px]" aria-hidden="true" />
        </Link>
      </div>

      {/* Mixed horizontal scrolling strips in 2-up desktop framing */}
      <div className="space-y-[26px]">
        {[row1, row2].map((row, rIdx) => (
          <div
            key={rIdx}
            className="flex gap-[16px] md:gap-[28px] overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth"
            tabIndex={0}
            aria-label={`Design gallery row ${rIdx + 1}`}
          >
            {row.map((item) => (
              <DesignMediaCard
                key={item.id}
                item={item}
                className="w-[310px] md:w-[calc(50%-14px)] snap-start"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
