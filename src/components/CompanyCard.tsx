import type { Company } from "@/lib/companies";

function gradeStyle(grade: string) {
  if (grade === "A") return "text-green-text bg-green-bg border-[#16a34a30]";
  if (grade === "B") return "text-gold-text bg-gold-bg border-[#ca9a2e30]";
  return "text-red bg-red-bg border-[#dc262630]";
}

export default function CompanyCard({ company }: { company: Company }) {
  const isUp = company.revenueChangePct >= 0;

  return (
    <a
      href={`/reports/${company.reportFile}`}
      className="group block bg-surface border border-border rounded-xl p-6 shadow-[0_1px_3px_rgba(16,36,26,0.06)] hover:border-border2 hover:shadow-[0_2px_8px_rgba(16,36,26,0.08)] transition-all"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-green-text bg-green-bg px-2.5 py-1 rounded-md mb-3">
            {company.sector}
          </div>
          <h3 className="text-[19px] font-extrabold tracking-tight text-text leading-snug group-hover:text-green-text transition-colors">
            {company.name}
          </h3>
          <div className="font-mono text-[11px] text-muted mt-1">
            {company.city}
          </div>
        </div>
        <div
          className={`shrink-0 text-right border rounded-md px-3 py-2 ${gradeStyle(
            company.healthGrade
          )}`}
        >
          <div className="text-lg font-extrabold leading-none">
            {company.healthScore}
          </div>
          <div className="font-mono text-[10px] font-semibold mt-1">
            {company.healthGrade} · {company.healthLabel}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-1">
            Revenue
          </div>
          <div className="text-[15px] font-extrabold text-text">
            ₹{company.revenueCr} Cr
          </div>
          <div
            className={`text-[11px] font-semibold mt-0.5 ${
              isUp ? "text-green-text" : "text-red"
            }`}
          >
            {isUp ? "▲" : "▼"} {Math.abs(company.revenueChangePct)}%
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-1">
            PAT
          </div>
          <div className="text-[15px] font-extrabold text-text">
            ₹{company.patCr} Cr
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-1">
            OPM / NPM
          </div>
          <div className="text-[15px] font-extrabold text-text">
            {company.opmPct}% / {company.npmPct}%
          </div>
        </div>
      </div>
    </a>
  );
}
