import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { DrawboardStrip } from "@/components/DrawboardStrip";
import { Footer } from "@/components/Footer";
import { GritCompareSlider } from "@/components/GritCompareSlider";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project · Mahbubur Rahman" };
  return {
    title: `${project.title} · Mahbubur Rahman`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div id="top" className="editorial-shell">
      <Navbar />
      <main className="shell-inset pt-[36px] pb-[56px]">
        {/* Breadcrumb */}
        <Link
          href={`/#work-${project.slug}`}
          className="inline-flex items-center gap-[5px] text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-[13px] h-[13px]" aria-hidden="true" />
          <span>Projects</span>
        </Link>

        {/* Case Hero */}
        <header className="mt-[34px]">
          <p className="text-[12.5px] text-[var(--text-muted)]">
            {project.category} · {project.dateLabel}
          </p>
          <h1 className="mt-[8px] text-[32px] md:text-[40px] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)]">
            {project.title}
          </h1>
          <p className="mt-[10px] text-[16px] leading-[1.5] text-[var(--text-secondary)]">
            {project.summary}
          </p>
          <div className="mt-[20px]">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-[7px] h-[36px] px-[14px] rounded-[6px] bg-[#f3f3f1] dark:bg-white/10 hover:bg-[#e7e7e4] dark:hover:bg-white/16 border border-[var(--border-hairline)] text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200"
            >
              <span>{project.liveLabel}</span>
              <ArrowUpRight
                className="w-[13px] h-[13px] text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                aria-hidden="true"
              />
            </a>
          </div>
        </header>

        {/* Hero Visual */}
        <div className="mt-[34px] aspect-[16/10] w-full rounded-[6px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-subtle)] animate-media-in">
          <Image
            src={project.poster}
            alt={project.title}
            width={1440}
            height={900}
            priority
            className="w-full h-full object-cover"
          />
        </div>

        {/* Essay & Media Sections */}
        <div className="mt-[64px] space-y-[68px]">
          {project.sections.map((section) => {
            const fullImages = section.images?.filter((img) => img.layout === "full") || [];
            const twoUpImages = section.images?.filter((img) => img.layout === "two-up") || [];

            return (
              <section key={section.heading}>
                <div className="max-w-[580px]">
                  <h2 className="text-[20px] md:text-[22px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    {section.heading}
                  </h2>
                  {section.techStack && (
                    <p className="mt-[6px] text-[12.5px] text-[var(--text-muted)]">
                      {section.techStack}
                    </p>
                  )}
                  <div className="mt-[12px] space-y-[12px] text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </div>

                {fullImages.map((img) => (
                  <figure key={img.src} className="mt-[28px]">
                    <div className="w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] animate-media-in">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="mt-[8px] text-[12.5px] text-[var(--text-muted)]">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}

                {twoUpImages.length > 0 && (
                  <div className="mt-[24px] grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                    {twoUpImages.map((img) => (
                      <figure key={img.src}>
                        <div className="w-full overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] animate-media-in">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            width={img.width}
                            height={img.height}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                        {img.caption && (
                          <figcaption className="mt-[8px] text-[12.5px] text-[var(--text-muted)]">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}

                {section.hasSketchCompare && (
                  <GritCompareSlider
                    finalSrc={section.compareFinal || project.poster}
                    title={project.title}
                  />
                )}
              </section>
            );
          })}
        </div>

        {/* Next Project Pagination */}
        <nav
          aria-label="Project pagination"
          className="mt-[68px] pt-[28px] pb-[28px] border-t border-[var(--border-hairline)] flex items-center justify-between text-[13.5px]"
        >
          <Link
            href="/projects/"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            All projects
          </Link>
          <Link
            href={`/projects/${project.nextSlug}/`}
            className="inline-flex items-center gap-[5px] font-medium text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            <span>Next · {project.nextTitle}</span>
            <ArrowRight className="w-[13.5px] h-[13.5px]" aria-hidden="true" />
          </Link>
        </nav>
      </main>

      <DrawboardStrip />
      <Footer showWave={false} />
    </div>
  );
}
