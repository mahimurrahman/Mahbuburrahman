"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/lib/data";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article id={`work-${project.slug}`} data-reveal="" className="group">
      <Link
        href={`/projects/${project.slug}/`}
        aria-label={`Read the ${project.title} case study`}
        className="block relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[var(--bg-subtle)]"
      >
        <Image
          src={project.poster}
          alt={project.title}
          width={960}
          height={600}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.02]"
        />
      </Link>

      <div className="mt-[12px] flex items-center justify-between gap-[12px]">
        <h3 className="text-[15.5px] font-medium leading-[1.3] text-[var(--text-primary)] truncate">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[4px] hover:underline underline-offset-4"
          >
            <span>{project.title}</span>
            <ArrowUpRight className="w-[12.5px] h-[12.5px] text-[var(--text-muted)] shrink-0" aria-hidden="true" />
          </a>
        </h3>
        <Link
          href={`/projects/${project.slug}/`}
          className="group/cs press-scale inline-flex items-center gap-[4px] text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200 shrink-0"
        >
          <span>Case study</span>
          <ArrowRight
            className="w-[12.5px] h-[12.5px] transition-transform duration-200 group-hover/cs:translate-x-[2px]"
            aria-hidden="true"
          />
        </Link>
      </div>
      <p className="mt-[4px] text-[13.5px] leading-[1.45] text-[var(--text-muted)]">
        {project.summary}
      </p>
    </article>
  );
}

export function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="shell-inset pt-[24px] pb-[56px] scroll-mt-[84px]">
      <div className="flex items-baseline justify-between mb-[22px]" data-reveal="">
        <h2 className="text-[22px] md:text-[24px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
          Projects
        </h2>
        <Link
          href="/projects/"
          className="inline-flex items-center gap-[4px] text-[13.5px] text-[var(--text-primary)] hover:underline underline-offset-4"
        >
          <span>View all</span>
          <ArrowRight className="w-[13.5px] h-[13.5px]" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[28px] gap-y-[32px]">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
