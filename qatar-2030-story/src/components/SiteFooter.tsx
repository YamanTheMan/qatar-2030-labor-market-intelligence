export function SiteFooter() {
  return (
    <footer className="no-print mt-16 border-t border-line bg-surface">
      <div className="dash py-10 text-sm text-fg-2">
        <div className="max-w-lg space-y-3">
          <p className="text-base font-semibold text-fg">Qatar 2030 Skills Intelligence</p>
          <p>
            Where Qatar&rsquo;s 2030 strategies ask for more skills than employers hire for today. A CMU Tepper MSBA
            Capstone (2025) for Qatar Foundation&rsquo;s Higher Education Division and the Qatar Human Capital Manara
            initiative.
          </p>
          <p className="text-fg-3">
            Aiko Kikuchi · Akhmed Sungurov · Arshia Sabdar · Dima Polukhin · Malak Alseaf. Advised by Professor Ganesh
            Mani.
          </p>
        </div>
      </div>
      <div className="dash border-t border-line py-5 text-xs leading-relaxed text-fg-3">
        Analytical figures are computed from the capstone pipeline outputs in <code>data/</code>. Hub locations and
        anchor organisations are a reference layer added for this dashboard; the dataset itself is by sector, not by
        place. No tracking, no cookies. The base map loads from{" "}
        <a className="underline" href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a> ©{" "}
        <a className="underline" href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer">OpenMapTiles</a>, data from{" "}
        <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>.
      </div>
    </footer>
  );
}
