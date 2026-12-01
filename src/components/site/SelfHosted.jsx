import { ShieldCheck, KeyRound, ServerCog } from "lucide-react";

const POINTS = [
  { icon: KeyRound, title: "Your tokens stay yours", text: "Access tokens live in a local JSON document on your machine or server." },
  { icon: ServerCog, title: "Run anywhere", text: "Self-host on your laptop or a box you control. No cloud lock-in." },
  { icon: ShieldCheck, title: "No intermediaries", text: "Posts go out through official platform APIs. We never touch your data." },
];

export default function SelfHosted() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-16">
      <div className="surface relative overflow-hidden p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(99,102,241,0.18), rgba(99,102,241,0))" }}
        />
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-violet">
              Self-hosted and private
            </span>
            <h2 className="mt-5 font-display text-[32px] font-extrabold tracking-tight text-brand-ink sm:text-[38px]">
              Zero intermediaries. Real platform APIs.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Octopus Reach runs on your server or laptop. Your access tokens and posts are saved locally and never transmitted to third-party databases.
            </p>
            <div className="mt-6 space-y-3">
              {POINTS.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-mint text-brand-green">
                    <p.icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[14px] font-bold text-brand-ink">{p.title}</span>
                    <span className="block text-[13px] leading-relaxed text-muted-foreground">{p.text}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-brand-ink p-6 font-mono text-[13px] leading-relaxed shadow-[0_30px_60px_-30px_rgba(31,32,48,0.7)]">
            <div className="mb-4 flex items-center gap-2 text-muted-foreground">
              <span className="h-3 w-3 rounded-full bg-brand-tangerine" />
              <span className="h-3 w-3 rounded-full bg-brand-lemon" />
              <span className="h-3 w-3 rounded-full bg-brand-green" />
              <span className="ml-2 text-[12px]">~ octopus-reach · workspace</span>
            </div>
            <p className="text-muted-foreground/70"># Launch Octopus Reach workspace in 2 steps</p>
            <p className="mt-3 text-white">
              <span className="text-brand-lemon">1.</span> Connect official API tokens for LinkedIn, Meta, YouTube & Pinterest
            </p>
            <p className="mt-2 text-white">
              <span className="text-brand-lemon">2.</span> Publish once, schedule autopilot broadcasts across all 6 networks
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["#self-hosted", "#private", "#api-native"].map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-brand-lagoon">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}