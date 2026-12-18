import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { StippledWave } from "@/components/StippledWave";
import { DesignMediaCard } from "@/components/DesignSection";
import { DrawboardStrip } from "@/components/DrawboardStrip";
import { Footer } from "@/components/Footer";
import { DESIGNS } from "@/lib/data";

export const metadata = {
  title: "Designs · Mahbubur Rahman",
  description: "Curated 2023–2024 posters, Bangla typography, brand marks, and digital art by Mahbubur Rahman.",
};

export default function AllDesignsPage() {
  return (
    <div id="top" className="editorial-shell">
      <Navbar />
      <main>
        <StippledWave position="top" />

        <section className="shell-inset pt-[18px] pb-[48px]">
          <Link
            href="/"
            className="inline-flex items-center gap-[5px] text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-[13px] h-[13px]" aria-hidden="true" />
            <span>Back</span>
          </Link>

          <h1 className="mt-[18px] mb-[26px] text-[26px] md:text-[28px] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
            Designs
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[28px] gap-y-[30px]">
            {DESIGNS.map((item) => (
              <DesignMediaCard key={item.id} item={item} className="w-full" />
            ))}
          </div>

          <div className="mt-[38px] flex justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-[5px] text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
            >
              <ArrowLeft className="w-[13px] h-[13px]" aria-hidden="true" />
              <span>Back</span>
            </Link>
          </div>
        </section>
      </main>
      <DrawboardStrip />
      <Footer showWave />
    </div>
  );
}
