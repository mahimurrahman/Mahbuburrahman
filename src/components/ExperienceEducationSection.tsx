import React from "react";
import Image from "next/image";
import { SITE_PROFILE } from "@/lib/data";

function FreelanceMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[20px] h-[20px] text-[#6d7a88]"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="9" height="9" rx="1" opacity="0.55" />
      <rect x="11" y="10" width="9" height="9" rx="1" opacity="0.9" />
    </svg>
  );
}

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
        <div className="space-y-[22px]">
          {SITE_PROFILE.experience.map((exp) => (
            <div
              key={exp.id}
              className="flex items-start justify-between gap-[16px]"
            >
              <div className="flex items-start gap-[14px] min-w-0 flex-1">
                {exp.logo ? (
                  <div className="w-[42px] h-[42px] rounded-[6px] bg-white border border-[var(--border-hairline)] overflow-hidden flex items-center justify-center shrink-0 p-[2px]">
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div
                    className="w-[42px] h-[42px] rounded-[6px] bg-[#edf0f4] dark:bg-[#1c1f24] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <FreelanceMark />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[2px]">
                    <h3 className="text-[15px] font-medium text-[var(--text-primary)] leading-[1.35]">
                      {exp.company}
                    </h3>
                    <span className="text-[12.5px] text-[var(--text-muted)] shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  {exp.roles.length > 1 ? (
                    <div className="mt-[8px] space-y-[9px] pl-[12px] border-l border-[var(--border-hairline)]">
                      {exp.roles.map((r) => (
                        <div key={r.title}>
                          <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[1px]">
                            <p className="text-[13.5px] font-medium text-[var(--text-primary)] leading-[1.35]">
                              {r.title}
                            </p>
                            <span className="text-[12px] text-[var(--text-muted)]">
                              {r.period}
                            </span>
                          </div>
                          <p className="mt-[1px] text-[12.5px] text-[var(--text-muted)]">
                            {exp.employmentType} · {r.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="mt-[2px] text-[13.5px] font-normal text-[var(--text-secondary)]">
                        {exp.roles[0].title} · {exp.employmentType}
                      </p>
                      <p className="mt-[1px] text-[12.5px] text-[var(--text-muted)]">
                        {exp.roles[0].location}
                      </p>
                    </>
                  )}
                </div>
              </div>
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
                <div className="w-[42px] h-[42px] rounded-[6px] bg-white border border-[var(--border-hairline)] overflow-hidden flex items-center justify-center shrink-0 p-[2px]">
                  <Image
                    src={edu.logo}
                    alt={`${edu.school} crest`}
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                  />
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
            href={SITE_PROFILE.gmailComposeUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {SITE_PROFILE.email}
          </a>
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Mail app
          </a>
          <a
            href={SITE_PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            WhatsApp · {SITE_PROFILE.phoneDisplay}
          </a>
          <a
            href={`tel:${SITE_PROFILE.phoneRaw}`}
            className="font-mono text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Call
          </a>
        </div>
      </section>
    </>
  );
}
