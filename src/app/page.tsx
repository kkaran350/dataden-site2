import { getAllCompanies, getAllSectors } from "@/lib/companies";
import CompanyExplorer from "@/components/CompanyExplorer";

export default async function Home() {
  const [companies, sectors] = await Promise.all([
    getAllCompanies(),
    getAllSectors(),
  ]);

  const stats = [
    { label: "Companies tracked", value: `${companies.length}+` },
    { label: "Metrics per report", value: "7" },
    { label: "Data source", value: "Primary filings" },
    { label: "Coverage", value: "Pre-IPO & Unlisted" },
  ];

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-green flex items-center justify-center">
              <span className="text-white text-[11px] font-extrabold">D</span>
            </div>
            <div className="text-[13px] font-bold uppercase tracking-wide text-text2">
              DataDen
            </div>
          </div>
          <nav className="font-mono text-[11px] font-semibold text-gold-text bg-gold-bg border border-[#ca9a2e30] px-3 py-1 rounded-md uppercase tracking-wide">
            Unlisted Shares Research
          </nav>
        </div>
      </header>

      {/* HERO */}
      <div className="relative overflow-hidden">
        {/* background layers */}
        <div className="absolute inset-0 hero-dotgrid pointer-events-none" />
        <div className="hero-blob absolute -top-20 left-[-10%] w-[420px] h-[420px] rounded-full bg-green pointer-events-none" />
        <div className="hero-blob absolute -top-10 right-[-8%] w-[380px] h-[380px] rounded-full bg-gold pointer-events-none" />

        <main className="relative max-w-6xl mx-auto px-6 pt-16 pb-14">
          <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-start mb-14">
            <div>
              <div className="fade-up inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-green-text bg-green-bg border border-[#16a34a25] px-2.5 py-1 rounded-md mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
                Research Coverage · Updated Continuously
              </div>

              <h1
                className="fade-up text-4xl md:text-6xl font-extrabold tracking-tight text-text leading-[1.08] mb-5"
                style={{ animationDelay: "0.05s" }}
              >
                See what&apos;s really inside India&apos;s{" "}
                <span className="bg-gradient-to-r from-green-text to-gold-text bg-clip-text text-transparent">
                  unlisted companies
                </span>
                .
              </h1>

              <p
                className="fade-up text-[17px] leading-relaxed text-muted max-w-2xl mb-9"
                style={{ animationDelay: "0.1s" }}
              >
                Every report breaks down revenue, margins, debt, and cash
                flow behind a single Financial Health Score — so you can
                size up a pre-IPO company in minutes, not hours of digging
                through filings.
              </p>

              <div
                className="fade-up grid grid-cols-2 md:grid-cols-4 gap-4"
                style={{ animationDelay: "0.15s" }}
              >
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="bg-surface border border-border rounded-xl px-4 py-3 shadow-[0_1px_3px_rgba(16,36,26,0.06)]"
                  >
                    <div className="text-xl font-extrabold text-text tracking-tight">
                      {s.value}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-muted mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating preview card — decorative, shows a sample health score */}
            <div
              className="fade-up hidden lg:block relative pt-6"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="absolute inset-0 hero-blob bg-green opacity-20 rounded-full" />
              <div className="relative bg-surface border border-border rounded-2xl p-5 shadow-[0_8px_30px_rgba(16,36,26,0.12)] rotate-[3deg] hover:rotate-0 transition-transform duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-muted mb-1">
                      Sample Report
                    </div>
                    <div className="text-[13px] font-extrabold text-text">
                      Financial Health Score
                    </div>
                  </div>
                  <div className="text-[10px] font-mono font-semibold text-green-text bg-green-bg px-2 py-0.5 rounded">
                    B
                  </div>
                </div>

                <div className="flex items-center justify-center py-3">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="50"
                      fill="none"
                      stroke="var(--green)"
                      strokeWidth="10"
                      strokeDasharray={2 * Math.PI * 50}
                      strokeDashoffset={2 * Math.PI * 50 * (1 - 0.64)}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                    />
                    <text
                      x="60"
                      y="66"
                      textAnchor="middle"
                      fontSize="28"
                      fontWeight="800"
                      fill="var(--text)"
                    >
                      64
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
                  <div>
                    <div className="text-[9px] font-semibold uppercase text-muted">
                      OPM
                    </div>
                    <div className="text-[12px] font-extrabold text-text">
                      10.9%
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] font-semibold uppercase text-muted">
                      NPM
                    </div>
                    <div className="text-[12px] font-extrabold text-text">
                      7.3%
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] font-semibold uppercase text-muted">
                      Grade
                    </div>
                    <div className="text-[12px] font-extrabold text-green-text">
                      Healthy
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="fade-up" style={{ animationDelay: "0.25s" }}>
            <CompanyExplorer companies={companies} sectors={sectors} />
          </div>
        </main>
      </div>

      <footer className="border-t border-border py-7 text-center">
        <p className="font-mono text-[11px] text-muted">
          DATADEN · GENERATED RESEARCH · NOT INVESTMENT ADVICE
        </p>
      </footer>
    </div>
  );
}