export default function SelfHosted() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-14">
      <span className="mx-auto flex w-fit items-center gap-1.5 rounded-full border border-brand-violet/25 bg-brand-violetSoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-violet">
        Self-hosted and private
      </span>
      <h2 className="mx-auto mt-5 max-w-2xl text-center font-display text-[34px] font-extrabold tracking-tight text-brand-ink">
        Zero intermediaries. Real platform APIs.
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-relaxed text-muted-foreground">
        Octopus Reach runs on your server or laptop. Your access tokens and posts are saved in a local JSON document and never transmitted to third-party databases.
      </p>
      <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl bg-brand-ink p-6 font-mono text-[13px] leading-relaxed shadow-xl">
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
      </div>
    </section>
  );
}