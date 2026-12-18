import React from "react";
import { SITE_PROFILE } from "@/lib/data";

export function ExperienceEducationSection() {
  return (
    <>
      {/* Experience */}
      <section
        id="experience"
        data-reveal=""
        className="shell-inset pt-[24px] pb-[40px] scroll-mt-[84px]"
      >
        <h2 className="text-[22px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)] mb-[22px]">
          Experience
        </h2>
        <div className="space-y-[20px]">
          {SITE_PROFILE.experience.map((exp) => (
            <div
              key={exp.company}
              className="flex items-start justify-between gap-[16px]"
            >
              <div className="flex items-start gap-[14px]">
                <div
                  className="w-[40px] h-[40px] rounded-[4px] text-white flex items-center justify-center shrink-0 font-mono text-[12.5px] font-semibold tracking-tight"
                  style={{ backgroundColor: exp.accent }}
                >
                  {exp.monogram}
                </div>
                <div>
                  <h3 className="text-[15px] font-medium text-[var(--text-primary)] leading-[1.35]">
                    {exp.company}
                  </h3>
                  <p className="mt-[2px] text-[13.5px] text-[var(--text-muted)]">
                    {exp.role}
                  </p>
                </div>
              </div>
              <span className="text-[12.5px] text-[var(--text-muted)] shrink-0 pt-[2px]">
                {exp.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        data-reveal=""
        className="shell-inset pt-[20px] pb-[56px] scroll-mt-[84px]"
      >
        <h2 className="text-[22px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)] mb-[22px]">
          Education
        </h2>
        <div className="space-y-[18px]">
          {SITE_PROFILE.education.map((edu) => (
            <div
              key={edu.school}
              className="flex items-start justify-between gap-[16px]"
            >
              <div className="flex items-start gap-[14px]">
                <div className="w-[40px] h-[40px] rounded-[4px] bg-[#6d1424] text-white flex items-center justify-center shrink-0 font-mono text-[12.5px] font-semibold">
                  {edu.monogram}
                </div>
                <div>
                  <h3 className="text-[15px] font-medium text-[var(--text-primary)] leading-[1.35]">
                    {edu.school}
                  </h3>
                  <p className="mt-[2px] text-[13.5px] text-[var(--text-muted)]">
                    {edu.degree}
                  </p>
                </div>
              </div>
              <span className="text-[12.5px] text-[var(--text-muted)] shrink-0 pt-[2px]">
                {edu.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="shell-inset pt-[44px] pb-[60px] border-t border-[var(--border-hairline)]">
        <h2 className="text-[15px] font-normal text-[var(--text-muted)]">
          {SITE_PROFILE.ctaHeading}
        </h2>
        <div className="mt-[8px] flex flex-wrap items-center gap-x-[18px] gap-y-[6px] text-[14px]">
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="font-medium text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {SITE_PROFILE.email}
          </a>
          <a
            href={`tel:${SITE_PROFILE.phoneRaw}`}
            className="font-mono text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {SITE_PROFILE.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
