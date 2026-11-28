import type { Metadata } from "next";
import { ExperimentLab } from "@/components/lab/ExperimentLab";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { IceBacklog } from "@/components/visuals/ExperimentVisuals";
import { EXPERIMENTS, EXPERIMENT_MODELS } from "@/content/experiments";

export const metadata: Metadata = {
  title: "Experimentation Lab",
  description: `${EXPERIMENTS.length} growth experiment ideas grouped by business model (mobile apps, SaaS, e-commerce, marketplaces, food delivery, EdTech, fintech, real estate, clinics, lead generation, multi-branch services), each with a hypothesis and a decision metric.`,
  alternates: { canonical: "/experimentation-lab" },
};

export default function ExperimentationLab() {
  return (
    <>
      <PageHero
        eyebrow="Experimentation Lab"
        title={`${EXPERIMENTS.length} growth experiments, ready to test.`}
        lead={`A working library of experiment ideas across ${EXPERIMENT_MODELS.length} business models. Each one is a hypothesis with the metric that decides it, not a promised result. Filter by your model and the stage of the funnel you want to move.`}
      />
      <Section>
        <ExperimentLab />
      </Section>
      <Section
        tone="card"
        eyebrow="How we'd run it"
        title="Ideas are cheap. A testing system is not."
        lead="We'd prioritise with ICE (impact, confidence, ease), test weekly and keep every result in one learning log."
        aside={<IceBacklog />}
      />
      <CtaBand source="experimentation_lab" />
    </>
  );
}
