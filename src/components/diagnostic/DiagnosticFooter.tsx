import Link from "next/link";
import { ConsentSettingsButton } from "@/components/site/ConsentBanner";

/** The small footer on /diagnostic, where the main menu and the site footer stay off. */
export function DiagnosticFooter() {
  return (
    <footer className="border-t border-line bg-paper print:hidden">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-3 gap-y-1 px-4 py-6 text-sm text-ink-2 sm:px-6 lg:px-10">
        <Link href="/privacy" className="underline-offset-4 hover:underline">
          Privacy Notice
        </Link>
        <span aria-hidden>·</span>
        <ConsentSettingsButton label="Privacy settings" className="!mt-0" />
        <span aria-hidden>·</span>
        <Link href="/" className="underline-offset-4 hover:underline">
          growxera.com
        </Link>
      </div>
    </footer>
  );
}
