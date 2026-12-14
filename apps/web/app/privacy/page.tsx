import type { Metadata } from "next";
import { Card, Eyebrow } from "@/components/ui";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";

export const metadata: Metadata = {
  title: "Privacy policy · AI Interviewer",
  description: "What data AI Interviewer collects, how your voice, resume and uploads are handled, and which third-party processors are involved.",
};

/**
 * Public privacy policy. Pure static render, no auth, no data access.
 *
 * Describes what the application actually does today without fabricating
 * legal entity names, registered addresses, or unverified compliance claims.
 */
export default function PrivacyPolicyPage() {
  return (
    <>
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-5 pt-12 sm:px-6 sm:pt-16">
        <header className="animate-rise">
          <Eyebrow>Privacy policy</Eyebrow>
          <h1 className="font-display mt-3 text-[36px] leading-[1.12] sm:text-5xl">Privacy policy</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-muted)]">
            What we collect when you practise on AI Interviewer, how your resume and voice sessions
            are processed, and which external services handle them.
          </p>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Last updated: <span className="font-medium">[TO BE COMPLETED — date at publication]</span>
          </p>
        </header>

        <Card className="mt-8 p-5">
          <h2 className="text-sm font-semibold">In short</h2>
          <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">
            <li>· Your account, interviews, resumes, and uploaded materials are private to your account.</li>
            <li>· Resume analysis deliberately strips personal identifying details (name, phone, email, links) from the structured profile.</li>
            <li>· Live voice sessions are transcribed and evaluated by third-party AI &amp; voice processors to run the interview and build your report.</li>
            <li>· We do not sell your data or share your interview scores with employers or recruiters.</li>
          </ul>
        </Card>

        <Section id="what-we-collect" title="What we collect">
          <p>
            <strong>Account information:</strong> When you sign in with Google or an email magic link,
            we store your user identifier, email address, and display name to manage your account and
            interview credit balance.
          </p>
          <p>
            <strong>Uploaded documents:</strong> If you use resume-based or custom-material interviews,
            we extract text from the file you upload so we can analyse it and generate your tailored
            interview plan. Documents are scoped to your account via database row-level security.
          </p>
          <p>
            <strong>Interview evidence &amp; transcripts:</strong> During a session, we record the
            questions asked, your spoken responses as transcribed text, and the signal evaluations used
            to compute your report and progress trends.
          </p>
          <p>
            <strong>Billing records:</strong> If you purchase credits or a subscription, we store
            transaction identifiers, product ids, credit grants, and subscription status. Card or UPI
            credentials are handled directly by our payment processor and never touch our servers.
          </p>
        </Section>

        <Section id="processors" title="Third-party services we use">
          <p>
            Running a real-time voice interview requires external infrastructure. Depending on the
            features you use, data is processed by:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li><strong>Supabase:</strong> authentication and database storage.</li>
            <li><strong>LiveKit:</strong> real-time WebRTC audio transport during live sessions.</li>
            <li><strong>Deepgram:</strong> speech-to-text transcription of your spoken answers.</li>
            <li><strong>Cartesia:</strong> text-to-speech synthesis for the interviewer&rsquo;s voice.</li>
            <li><strong>Anthropic (Claude):</strong> document analysis, question generation, and per-turn answer evaluation.</li>
            <li><strong>Razorpay:</strong> payment checkout, subscriptions, and webhook verification.</li>
          </ul>
        </Section>

        <Section id="retention" title="Retention & deletion">
          <p>
            Your interview history, reports, and uploaded documents remain in your account so you can
            review your progress over time. To request account or data deletion, contact{" "}
            <span className="rounded bg-[var(--color-caution-wash)] px-1.5 py-0.5 text-xs font-medium text-[var(--color-ink)]">
              [TO BE COMPLETED — support email address]
            </span>.
          </p>
        </Section>

        <section className="mt-10 rounded-[var(--radius-card)] bg-[var(--color-sunken)] px-5 py-4 text-xs leading-relaxed text-[var(--color-muted)]">
          This is a product policy draft and may be updated before general availability. It is
          written to describe current system behaviour and is not legal advice.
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
