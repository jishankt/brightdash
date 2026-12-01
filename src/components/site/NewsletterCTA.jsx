import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const GREEN = "#00c853";
const BLUE = "#5AA6DD";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:py-16">
      <div
        className="relative overflow-hidden rounded-[2rem] px-7 py-12 sm:px-12 lg:py-16"
        style={{
          background:
            "radial-gradient(50% 60% at 8% 0%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 60%), linear-gradient(120deg, #0e1116 0%, #12161c 60%, #0a1418 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full opacity-60 blur-3xl"
          style={{ background: `radial-gradient(closest-side, rgba(0,200,83,0.3), rgba(0,200,83,0))` }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-50 blur-3xl"
          style={{ background: `radial-gradient(closest-side, rgba(90,166,221,0.3), rgba(90,166,221,0))` }}
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[32px] font-extrabold tracking-tight text-white sm:text-[44px]">
            Grow your brand faster with one all-in-one platform.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            Connect your channels, draft with AI and schedule at the best time. Get product updates and social tips in your inbox.
          </p>

          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-[14px] text-white outline-none placeholder:text-white/40 focus:border-[#00c853]/50 focus:ring-4 focus:ring-[#00c853]/15"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: GREEN, boxShadow: `0 16px 32px -16px ${GREEN}` }}
            >
              Subscribe <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          {done && (
            <p className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold" style={{ color: GREEN }}>
              <Check className="h-3.5 w-3.5" /> You're on the list. Talk soon.
            </p>
          )}
          <p className="mt-4 text-[11.5px] text-white/35">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}