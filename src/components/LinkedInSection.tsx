import React from "react";
import { ArrowUpRight } from "lucide-react";
import { LINKEDIN_POSTS, SITE_PROFILE } from "@/lib/data";

export function LinkedInSection() {
  return (
    <section
      id="linkedin"
      className="shell-inset pt-[22px] pb-[52px] scroll-mt-[84px]"
    >
      <div
        className="flex items-baseline justify-between mb-[20px]"
        data-reveal=""
      >
        <h2 className="text-[22px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
          Latest from LinkedIn
        </h2>
        <a
          href={SITE_PROFILE.linkedinActivityUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-[4px] text-[13.5px] text-[var(--text-primary)] hover:underline underline-offset-4"
        >
          <span>Recent activity</span>
          <ArrowUpRight className="w-[13.5px] h-[13.5px]" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
        {LINKEDIN_POSTS.map((post) => (
          <a
            key={post.id}
            href={post.href}
            target="_blank"
            rel="noreferrer"
            data-reveal=""
            className="group block rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-page)]/50 hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] p-[18px] transition-colors duration-200"
          >
            <div className="flex items-center justify-between gap-[8px] text-[12px] text-[var(--text-muted)]">
              <span>
                {post.type} · {post.date}
              </span>
              <span className="inline-flex items-center gap-[4px]">
                {post.likes && <span>{post.likes}</span>}
                <ArrowUpRight
                  className="w-[13px] h-[13px] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                  aria-hidden="true"
                />
              </span>
            </div>

            <h3 className="mt-[8px] text-[15px] font-medium leading-[1.35] text-[var(--text-primary)]">
              {post.title}
            </h3>

            {post.banglaQuote && (
              <p
                lang="bn"
                className="mt-[6px] text-[14.5px] leading-[1.6] text-[var(--text-primary)]"
                style={{ fontFamily: "var(--font-bengali), var(--font-satoshi)" }}
              >
                &ldquo;{post.banglaQuote}&rdquo;
              </p>
            )}

            <p className="mt-[6px] text-[13.5px] leading-[1.5] text-[var(--text-muted)]">
              {post.excerpt}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
