import type { Metadata } from "next";
import Link from "next/link";
import { Card, Eyebrow } from "@/components/ui";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";

export const metadata: Metadata = {
  title: "Terms of service · AI Interviewer",
  description: "Terms for using AI Interviewer, including credits, acceptable use, and AI evaluation limitations.",
};

/**
 * Public terms of service. Pure static render, no auth, no data access.
 *
 * Deliberately avoids fabricating legal entity names, addresses, or governing
 * jurisdictions until finalised for publication.
 */
export default function TermsPage() {
  return (
    <>
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-5 pt-12 sm:px-6 sm:pt-16">
        <header className="animate-rise">
          <Eyebrow>Terms of service</Eyebrow>
          <h1 className="font-display mt-3 text-[36px] leading-[1.12] sm:text-5xl">Terms of service</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-muted)]">
            The ground rules for using AI Interviewer. Written in plain language to match how the
            product actually works.
          </p>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Last updated: <span className="font-medium">[TO BE COMPLETED — date at publication]</span>
          </p>
        </header>

        <Card className="mt-8 p-5">
          <h2 className="text-sm font-semibold">Key points</h2>
          <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
            <li>· AI Interviewer is a practice tool — not a recruiter, employer, or hiring guarantee.</li>
            <li>· Scores and feedback are produced by an AI system and can occasionally be imperfect.</li>
            <li>· One credit equals one interview session; credits do not expire.</li>
            <li>· Only upload resumes or study materials you have the right to use.</li>
          </ul>
        </Card>

        <Section id="service" title="The service">
          <p>
            AI Interviewer provides interactive voice-based mock interviews and automated rubric
            feedback for personal practice. We do not promise job offers, interview passes, or
            human-level judgement.
          </p>
        </Section>

        <Section id="accounts-credits" title="Accounts, credits & billing">
          <p>
            New accounts receive two free interview credits. Additional credits can be purchased via
            one-time top-ups or a recurring monthly subscription. You can cancel automatic renewal at
            any time from the{" "}
            <Link href="/billing" className="text-[var(--color-accent-ink)] underline">
              billing page
            </Link>
            ; already-granted credits remain in your balance.
          </p>
          <p>
            Refunds and billing disputes are covered in our{" "}
            <Link href="/refund-policy" className="text-[var(--color-accent-ink)] underline">
              refund policy
            </Link>.
          </p>
        </Section>

        <Section id="acceptable-use" title="Acceptable use">
          <p>You agree not to:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Abuse, automate, or scrape the service, or attempt to extract internal grading rubrics.</li>
            <li>Upload unlawful content, malware, or confidential third-party documents you are not authorised to share.</li>
            <li>Create multiple accounts to abuse free trial credits or promotional codes.</li>
          </ul>
        </Section>

        <Section id="availability" title="Availability & changes">
          <p>
            Because live sessions rely on real-time audio and external AI providers, occasional
            interruptions or latency spikes can occur. If a technical failure on our side prevents an
            interview from running, we will restore the credit or review a refund.
          </p>
        </Section>

        <section className="mt-10 rounded-[var(--radius-card)] bg-[var(--color-sunken)] px-5 py-4 text-xs leading-relaxed text-[var(--color-muted)]">
          This is a product policy draft and may be updated before general availability. It is not
          legal advice. Contact:{" "}
          <span className="font-medium text-[var(--color-ink)]">[TO BE COMPLETED — support email address]</span>.
        </section>
      </main>
      <PublicFooter />
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-lg font-semibold">{title}</h2>
      <div className="mt-2.5 space-y-3 text-[15px] leading-relaxed text-[var(--color-muted)]">{children}</div>
    </section>
  );
}
