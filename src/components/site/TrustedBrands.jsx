const NAVY = "#0A1330";
const SLATE = "#64748B";
const BRANDS = ["Vercel", "GitHub", "Oracle", "Slack", "Microsoft", "Stripe", "Yahoo"];

export default function TrustedBrands() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-[1080px] px-5 text-center sm:px-8">
        <p className="text-[13px] font-medium" style={{ color: SLATE }}>
          Trusted by leading creators and teams
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {BRANDS.map((b) => (
            <span
              key={b}
              className="text-[18px] font-bold tracking-tight"
              style={{ color: NAVY, opacity: 0.45 }}
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}