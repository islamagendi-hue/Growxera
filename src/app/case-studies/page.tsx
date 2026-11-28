import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SHOW_CASE_STUDIES } from "@/config/flags";
import { CASE_STUDIES } from "@/content/case-studies";
import { CaseStudyCards } from "@/components/home/CaseStudyCards";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CaseResultsChart } from "@/components/visuals/CaseCharts";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "How Growx Era diagnoses growth bottlenecks and what changes as a result.",
  alternates: { canonical: "/case-studies" },
  // Keep out of search results until real cases are published.
  robots: { index: SHOW_CASE_STUDIES && CASE_STUDIES.length > 0, follow: true },
};

export default function CaseStudies() {
  if (!SHOW_CASE_STUDIES) notFound();
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            {[
              ["Problem", "Diagnosis"],
              ["Solution", "Result"],
            ].map(([a, b], i) => (
              <span key={a} className="block whitespace-nowrap">
                {a}
                <span aria-hidden className="mx-[0.45em] inline-block align-[0.1em] text-[0.6em] font-normal text-accent">
                  →
                </span>
                <span className="sr-only"> to </span>
                {b}
                {i === 1 && <span className="text-accent">.</span>}
              </span>
            ))}
          </>
        }
        lead={CASE_STUDIES.length ? "Real growth work across mobile apps, e-commerce, multi-branch services and EdTech in KSA and the GCC. Company names are withheld; every number is as reported." : "Case studies will be published here as engagements complete and clients approve them. Each leads with quantified business impact."}
        aside={CASE_STUDIES.length ? <CaseResultsChart studies={CASE_STUDIES} /> : undefined}
      />
      <Section>
        <CaseStudyCards />
      </Section>
      <CtaBand source="case_studies" />
    </>
  );
}
