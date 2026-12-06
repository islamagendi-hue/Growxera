import { ComingSoon } from "@/components/site/ComingSoon";
import { intakePaused } from "@/lib/server/intake";
import type { Metadata } from "next";
import { DiagnosticApp } from "@/components/diagnostic/DiagnosticApp";
import { DiagnosticFooter } from "@/components/diagnostic/DiagnosticFooter";

export const metadata: Metadata = {
  title: "Growth Diagnostic",
  description:
    "Get a free, preliminary Growth Score across seven dimensions, find your primary growth bottleneck, and see where your biggest opportunities may be.",
  alternates: { canonical: "/diagnostic" },
  ...(intakePaused() ? { robots: { index: false, follow: false } } : {}),
};

export default function DiagnosticPage() {
  if (intakePaused()) return <ComingSoon />;
  return (
    <>
      <DiagnosticApp />
      <DiagnosticFooter />
    </>
  );
}
