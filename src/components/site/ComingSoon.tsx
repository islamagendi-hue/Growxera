import Link from "next/link";
import { Container } from "@/components/ui/Section";

/** Shown instead of a form while public data intake is paused (LEAD_INTAKE_ENABLED=false). */
export function ComingSoon() {
  return (
    <section>
      <Container className="py-[3.4375rem] sm:py-[5.5625rem]">
        <div className="max-w-[56ch]">
          <p className="eyebrow">Coming soon</p>
          <h1 className="mt-6 text-h2 font-semibold">The free Growth Diagnostic is opening soon.</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-2">We are finishing our privacy notice first.</p>
          <p className="mt-10">
            <Link href="/" className="font-medium underline underline-offset-4">
              Back to home
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
