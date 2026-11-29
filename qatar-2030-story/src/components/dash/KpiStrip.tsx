"use client";
import type { ReactNode } from "react";
import { DEMAND, responseCounts } from "@/lib/dash/demand";
import { STEP_IDS, STEP_LABELS, type Kpis, type SkillAgg } from "@/lib/dash/model";
import { fmtInt, fmtPct } from "@/lib/format";
import { StepBar, TipBody, tip } from "./ui";

function Tile({ label, figure, unit, children, visual }: { label: string; figure: ReactNode; unit?: ReactNode; children?: ReactNode; visual?: ReactNode }) {
  return (
    <div className="d-card flex min-w-0 flex-col p-4 sm:p-5">
      <h2 className="d-eyebrow">{label}</h2>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="text-[2.5rem] font-semibold leading-none tracking-[-0.03em] text-fg lg:text-5xl">{figure}</span>
        {unit && <span className="text-[0.8125rem] text-fg-2">{unit}</span>}
      </p>
      {visual && <div className="mt-3.5">{visual}</div>}
      {children && <div className="d-sub mt-2.5">{children}</div>}
    </div>
  );
}

/** Share of a whole: one filled bar on a neutral track. */
function Meter({ share, color }: { share: number; color: string }) {
  return (
    <div className="h-2 overflow-hidden rounded-[3px] bg-surface-3">
      <div className="h-full rounded-r-[3px]" style={{ width: `${Math.max(0, Math.min(1, share)) * 100}%`, background: color }} />
    </div>
  );
}

/** Four headline figures, demand first. */
export function KpiStrip({ kpis, skills }: { kpis: Kpis; skills: SkillAgg[] }) {
  const n = kpis.total;
  const strong = skills.filter((s) => s.peak.strategic >= DEMAND.strong.min).length;
  const recruit = responseCounts(skills).recruit;
  const share = (x: number) => (n ? x / n : 0);

  return (
    <div data-tour="kpis" className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      <Tile label="Skills the plans prioritise" figure={fmtInt(n)} unit="skills" visual={<Meter share={share(strong)} color="var(--accent)" />}>
        {n ? `${fmtInt(strong)} of them are in strong demand.` : "No skills match these filters."}
      </Tile>

      <Tile
        label="Gaps in today's job market"
        figure={fmtInt(kpis.short)}
        unit={n ? `${fmtPct(share(kpis.short))} of the total` : undefined}
        visual={
          <div tabIndex={0} className="rounded-[3px]" {...tip(() => <TipBody title="How the skills break down" rows={[...STEP_IDS].reverse().filter((s) => kpis.steps[s] > 0).map((s) => [STEP_LABELS[s], fmtInt(kpis.steps[s])])} />)}>
            <StepBar steps={kpis.steps} />
          </div>
        }
      >
        Employers aren&apos;t yet hiring for these at the level the plans expect. {fmtInt(kpis.severe)} are large gaps.
      </Tile>

      <Tile label="Need hiring from abroad" figure={fmtInt(recruit)} unit="skills" visual={<Meter share={share(recruit)} color="var(--r-recruit)" />}>
        Needed soon, and the gap is too big to train for in time.
      </Tile>

      <Tile
        label="Priority for Qataris"
        figure={kpis.priorityShare === null ? "n/a" : fmtPct(kpis.priorityShare)}
        unit="of the gaps"
        visual={<Meter share={kpis.priorityShare ?? 0} color="var(--gold)" />}
      >
        {kpis.short > 0 ? `${fmtInt(kpis.priorityShort)} of the ${fmtInt(kpis.short)} gaps are marked as a priority for Qatari nationals.` : "No gaps with these filters."}
      </Tile>
    </div>
  );
}
