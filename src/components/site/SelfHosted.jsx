import { ShieldCheck, KeyRound, ServerCog, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

const POINTS = [
  { icon: KeyRound, title: "Your tokens stay yours", text: "Access tokens live in a local JSON document on your machine or server." },
  { icon: ServerCog, title: "Run anywhere", text: "Self-host on your laptop or a box you control. No cloud lock-in." },
  { icon: ShieldCheck, title: "No intermediaries", text: "Posts go out through official platform APIs. We never touch your data." },
];

export default function SelfHosted() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-8 shadow-[0_40px_90px_-60px_rgba(20,30,50,0.4)] sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full opacity-60 blur-3xl"
          style={{ background: `radial-gradient(closest-side, rgba(90,166,221,0.18), rgba(90,166,221,0))` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full opacity-60 blur-3xl"
          style={{ background: `radial-gradient(closest-side, rgba(0,200,83,0.16), rgba(0,200,83,0))` }}
        />
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <span
              className="inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]"
              style={{ background: "rgba(0,200,83,0.10)", color: GREEN }}
            >
              Self-hosted and private
            </span>
            <h2 className="mt-5 font-display text-[34px] font-extrabold tracking-tight text-[#1a1a1a] sm:text-[44px]">
              Zero intermediaries.
              <br className="hidden sm:block" /> Real platform APIs.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-[16px]">
              Octopus Reach runs on your server or laptop. Your access tokens and posts are saved locally and never transmitted to third-party databases.
            </p>
            <div className="mt-8 space-y-5">
              {POINTS.map((p) => (
                <div key={p.title} className="flex items-start gap-4">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl"
                    style={{ background: "rgba(0,200,83,0.12)", color: GREEN }}
                  >
                    <p.icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                  </span>
                  <span>
                    <span className="block text-[15.5px] font-bold text-[#1a1a1a]">{p.title}</span>
                    <span className="block text-[13.5px] leading-relaxed text-muted-foreground">{p.text}</span>
                  </span>
                </div>
              ))}
            </div>
            <Link
              to="/overview"
              className="mt-9 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: GREEN, boxShadow: `0 16px 32px -16px ${GREEN}` }}
            >
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#15171a] p-6 font-mono text-[13px] leading-relaxed shadow-[0_40px_80px_-40px_rgba(21,23,26,0.8)] sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF8A3D]" />
              <span className="h-3 w-3 rounded-full bg-[#FFE066]" />
              <span className="h-3 w-3 rounded-full" style={{ background: GREEN }} />
              <span className="ml-2 text-[12px] text-white/40">~ octopus-reach · workspace</span>
            </div>
            <p className="text-white/40"># Launch Octopus Reach workspace in 2 steps</p>
            <p className="mt-3 text-white">
              <span style={{ color: "#FFE066" }}>1.</span> Connect official API tokens for LinkedIn, Meta, YouTube & Pinterest
            </p>
            <p className="mt-2 text-white">
              <span style={{ color: "#FFE066" }}>2.</span> Publish once, schedule autopilot broadcasts across all 6 networks
            </p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {["#self-hosted", "#private", "#api-native", "#no-cloud-lock-in"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px]"
                  style={{ color: BLUE }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}