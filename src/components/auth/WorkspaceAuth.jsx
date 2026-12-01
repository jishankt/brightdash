import { useState } from "react";
import { ArrowLeft, Building2, Lock, ShieldCheck, User, Eye, EyeOff, ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { loginWithMfa, continueMfa } from "@/lib/authMfa";
import { safeReturnTo } from "@/lib/authReturnTo";
import { cn } from "@/lib/utils";

const LOGO = "https://base44.app/api/apps/6b0e5fbf28924157bd6f576e/files/mp/public/6b0e5fbf28924157bd6f576e/3b222fe26c25712e692b3d72fec3ba02_octopuslogomark.png";
const BRAND_BLUE = "#5AA6DD";
const GREEN = "#00c853";
const BADGE_GREEN = "#69f0ae";

const FEATURES = [
  "ZERO-TRUST MULTI-TENANT ARCHITECTURE",
  "Dedicated OAuth 2.0 social connections",
  "Cryptographic scrypt & HMAC session protection",
  "Independent queues & atomic SQLite/JSON storage",
];

function BrandPanel() {
  return (
    <div
      className="hidden w-[42%] max-w-[560px] shrink-0 flex-col justify-between px-10 py-12 lg:flex"
      style={{
        background:
          "radial-gradient(52% 40% at 12% -4%, rgba(0,200,83,0.14) 0%, rgba(0,200,83,0) 60%), radial-gradient(48% 38% at 96% 4%, rgba(90,166,221,0.16) 0%, rgba(90,166,221,0) 60%), #fafafa",
      }}
    >
      <div>
        <div className="flex items-center gap-2.5">
          <img src={LOGO} alt="Octopus Reach" className="h-9 w-9 rounded-xl object-cover" />
          <span className="font-display text-[17px] font-extrabold tracking-tight text-[#1a1a1a]">
            octopus reach
          </span>
          <span className="ml-1 h-2 w-2 rounded-full" style={{ background: GREEN }} />
        </div>

        <span
          className="mt-7 inline-block rounded-full border px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em]"
          style={{ borderColor: "rgba(0,200,83,0.3)", background: "rgba(0,200,83,0.10)", color: GREEN }}
        >
          Enterprise social media workspace
        </span>

        <h1 className="mt-6 font-display text-[34px] font-extrabold leading-[1.05] tracking-tight text-[#1a1a1a]">
          Secure brand rhythm.
          <br />
          <span style={{ color: GREEN }}>Total private control.</span>
        </h1>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted-foreground">
          Isolated company workspaces, direct REST API syndication, automated AI scheduling, and real-time cross-channel analytics.
        </p>

        <div className="mt-7 rounded-2xl border border-border bg-white p-5 shadow-[0_24px_50px_-40px_rgba(20,30,50,0.4)]">
          <ul className="space-y-3">
            {FEATURES.map((f, i) => (
              <li key={f} className="flex items-start gap-2.5 text-[13px]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: GREEN }} />
                <span className={cn(i === 0 ? "font-bold uppercase tracking-wide text-[#1a1a1a]" : "font-medium text-[#1a1a1a]/70")}>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-[11.5px] text-muted-foreground">Kyle Solutions Private Limited · Self-hosted & Verified</p>
    </div>
  );
}

function Input({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        {...props}
        className="h-12 w-full rounded-xl border border-border bg-white pl-10 pr-3 text-[14px] text-brand-ink shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-shadow placeholder:text-muted-foreground/80 focus:border-[#00c853]/50 focus:ring-4 focus:ring-[#00c853]/10"
      />
    </div>
  );
}

export default function WorkspaceAuth() {
  const returnTo = safeReturnTo();
  const [mode, setMode] = useState("signin");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("form");
  const [keep, setKeep] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function switchMode(m) {
    setMode(m);
    setStep("form");
    setError("");
  }

  async function signIn(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await loginWithMfa(email, password);
      if (result.mfa_session_token) {
        await continueMfa(result, returnTo);
        return;
      }
      window.location.href = returnTo;
    } catch (err) {
      setError(err.message || "Unable to sign in");
    } finally {
      setBusy(false);
    }
  }

  async function register(e) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      await base44.auth.register({ email, password });
      setStep("otp");
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setBusy(false);
    }
  }

  async function verify(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await base44.auth.verifyOtp({ email, otpCode: otp });
      if (result?.access_token) base44.auth.setToken(result.access_token);
      try {
        if (company) await base44.auth.updateMe({ full_name: company });
      } catch {
        /* non-blocking */
      }
      window.location.href = returnTo;
    } catch (err) {
      setError(err.message || "Invalid verification code");
      setBusy(false);
    }
  }

  async function resend() {
    setError("");
    try {
      await base44.auth.resendOtp(email);
    } catch (err) {
      setError(err.message || "Failed to resend code");
    }
  }

  return (
    <div className="flex min-h-screen" style={{ background: "#fafafa" }}>
      <BrandPanel />

      <div className="flex flex-1 flex-col px-6 py-10 sm:px-12 lg:px-16">
        <a
          href={returnTo}
          className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold hover:underline" style={{ color: GREEN }}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Kyle Solutions
        </a>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          <div className="mb-7 flex rounded-xl border border-border bg-white p-1">
            <button
              onClick={() => switchMode("signin")}
              className={cn(
                "flex-1 rounded-lg px-4 py-2.5 text-[13px] font-bold transition-colors",
                mode === "signin" ? "bg-white text-brand-ink shadow-sm" : "text-muted-foreground hover:text-brand-ink"
              )}
            >
              Sign in
            </button>
            <button
              onClick={() => switchMode("register")}
              className={cn(
                "flex-1 rounded-lg px-4 py-2.5 text-[13px] font-bold transition-colors",
                mode === "register" ? "bg-white text-brand-ink shadow-sm" : "text-muted-foreground hover:text-brand-ink"
              )}
            >
              + Register company
            </button>
          </div>

          {mode === "signin" && step === "form" && (
            <>
              <h2 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink">Sign in to workspace</h2>
              <p className="mt-1.5 text-[13px] text-muted-foreground">Access Kyle Solutions marketing dashboard and social automations.</p>
              <form onSubmit={signIn} className="mt-7 space-y-4">
                <div>
                  <label className="field-label mb-1.5 block">Username or admin email</label>
                  <Input icon={User} type="email" autoComplete="email" placeholder="admin" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div>
                  <label className="field-label mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type={showPw ? "text" : "password"}
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 w-full rounded-xl border border-border bg-white pl-10 pr-16 text-[14px] text-brand-ink shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-shadow placeholder:text-muted-foreground/80 focus:border-[#00c853]/50 focus:ring-4 focus:ring-[#00c853]/10"
                    />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-muted-foreground hover:text-brand-violet">
                      {showPw ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
                <label className="flex items-center gap-2 text-[12.5px] font-medium text-brand-ink/70">
                  <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} className="h-4 w-4 rounded border-border" style={{ accentColor: GREEN }} />
                  Keep me signed in
                </label>
                {error ? <p className="text-[12.5px] font-medium text-destructive">{error}</p> : null}
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  style={{ background: GREEN }}
                >
                  {busy ? "Signing in..." : "Sign in to dashboard"} <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </>
          )}

          {mode === "register" && step === "form" && (
            <>
              <h2 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink">Create company workspace</h2>
              <p className="mt-1.5 text-[13px] text-muted-foreground">Launch an isolated workspace with private credentials and post queues.</p>
              <form onSubmit={register} className="mt-7 space-y-4">
                <div>
                  <label className="field-label mb-1.5 block">Company name</label>
                  <Input icon={Building2} placeholder="e.g. Kyle Solutions, Acme Corp" value={company} onChange={(e) => setCompany(e.target.value)} required />
                </div>
                <div>
                  <label className="field-label mb-1.5 block">Username or admin email</label>
                  <Input icon={User} type="email" autoComplete="email" placeholder="admin" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div>
                  <label className="field-label mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type={showPw ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 w-full rounded-xl border border-border bg-white pl-10 pr-16 text-[14px] text-brand-ink shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none transition-shadow placeholder:text-muted-foreground/80 focus:border-[#00c853]/50 focus:ring-4 focus:ring-[#00c853]/10"
                    />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[11.5px] font-semibold text-muted-foreground hover:text-brand-violet">
                      {showPw ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="field-label mb-1.5 block">Confirm password</label>
                  <Input icon={Lock} type="password" placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
                </div>
                {error ? <p className="text-[12.5px] font-medium text-destructive">{error}</p> : null}
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  style={{ background: GREEN }}
                >
                  {busy ? "Creating workspace..." : "Create workspace"} <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </>
          )}

          {mode === "register" && step === "otp" && (
            <>
              <h2 className="font-display text-[26px] font-extrabold tracking-tight text-brand-ink">Verify your email</h2>
              <p className="mt-1.5 text-[13px] text-muted-foreground">
                We sent a 6-digit code to <span className="font-semibold text-brand-ink">{email}</span>.
              </p>
              <form onSubmit={verify} className="mt-7 space-y-4">
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  inputMode="numeric"
                  autoFocus
                  placeholder="------"
                  className="h-14 w-full rounded-xl border border-border bg-white text-center text-[22px] font-bold tracking-[0.5em] text-brand-ink shadow-[0_1px_2px_rgba(16,24,40,0.04)] outline-none focus:border-[#00c853]/50 focus:ring-4 focus:ring-[#00c853]/10"
                />
                {error ? <p className="text-[12.5px] font-medium text-destructive">{error}</p> : null}
                <button
                  type="submit"
                  disabled={busy || otp.length < 6}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-bold text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  style={{ background: GREEN }}
                >
                  {busy ? "Verifying..." : "Verify & continue"} <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-center text-[12.5px] text-muted-foreground">
                  Didn't receive the code?{" "}
                  <button type="button" onClick={resend} className="font-semibold hover:underline" style={{ color: GREEN }}>Resend</button>
                </p>
              </form>
            </>
          )}
        </div>

        <p className="text-center text-[11px]" style={{ color: "#9e9e9e" }}>Protected by Kyle Solutions Security · REST API v2026.01</p>
      </div>
    </div>
  );
}