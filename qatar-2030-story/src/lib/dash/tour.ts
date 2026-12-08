/**
 * The guided tour's open state, shared between the header button and the tour
 * itself. A module-level store, so it survives a client-side navigation: the
 * button on another page sets it, then sends the reader to the dashboard.
 */
import { useSyncExternalStore } from "react";

let open = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function startTour() {
  open = true;
  emit();
}

export function endTour() {
  open = false;
  emit();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useTourOpen = () =>
  useSyncExternalStore(
    subscribe,
    () => open,
    () => false,
  );

export interface TourStep {
  /** `data-tour` value of the element to spotlight; none = a centred card */
  target?: string;
  title: string;
  body: string;
  /** what to click or look at, shown as a highlighted line */
  doThis?: string;
}

export const TOUR_STEPS: TourStep[] = [
  {
    title: "Welcome to the dashboard",
    body: "This short tour takes about two minutes. It walks you through each part of the page, from top to bottom, and tells you what to click.",
    doThis: "Click Next, or use the arrow keys. You can close the tour at any time and restart it from the Tour button at the top right.",
  },
  {
    target: "intro",
    title: "What this dashboard shows",
    body: "It lists the skills that NDS3 and other national plans say Qatar will need by 2030, and compares them with what employers ask for in job ads today. The numbers on the right show how much material it is based on.",
  },
  {
    target: "howto",
    title: "Unsure what a word means?",
    body: "Terms like “2030 demand”, “gap” and “suggested response” each have a short definition here.",
    doThis: "Click How to read this whenever you need a reminder.",
  },
  {
    target: "futures",
    title: "Step 1: choose a future",
    body: "The plans describe five possible versions of Qatar in 2030, such as faster diversification or a bigger hydrocarbon role. Each one needs different skills.",
    doThis: "Click a future, for example Diversification, to see only its skills. Click All futures to go back. It shows each skill in the future where its gap is biggest.",
  },
  {
    target: "filters",
    title: "Step 2: narrow it down (optional)",
    body: "Everything on the page below follows these filters.",
    doThis: "Pick a sector, choose how soon the skill is needed, or click Qatari priority to see only skills marked for Qatari nationals. Type in the search box to find a skill. Reset clears everything.",
  },
  {
    target: "kpis",
    title: "Step 3: read the headline numbers",
    body: "Read the four cards in order: how many skills the plans prioritise, how many have a gap in today’s job market, how many need hiring from abroad, and what share of the gaps are a priority for Qataris.",
    doThis: "Hover over the coloured bar in the second card to see small, medium and large gaps.",
  },
  {
    target: "map",
    title: "Step 4: look at the map",
    body: "Each circle is an economic hub, such as Ras Laffan or Education City. Darker red means a bigger average gap. A bigger circle means more skills with a gap.",
    doThis: "Hover over a circle to see its numbers. Click it to focus the whole page on that hub. Use + and − or scroll with ⌘/Ctrl to zoom.",
  },
  {
    target: "hubs",
    title: "The same hubs, as a list",
    body: "Hubs are ranked by their average gap. The bar under each one shows how its skills split between covered (blue/grey) and gaps (red).",
    doThis: "Click a hub to see who is based there and its largest gaps. Click All hubs to go back.",
  },
  {
    target: "briefing",
    title: "Step 5: brief a sector",
    body: "This answers the question “If Qatar invests in this sector, what skills does it need?”. The table compares all eight sectors.",
    doThis: "Click a sector name, for example Energy, to open its briefing: skills needed, gaps, how to fill them, and which hubs host it. Click a coloured part of the bar to list only those skills.",
  },
  {
    target: "demand-list",
    title: "Step 6: the skills most in demand",
    body: "Each skill has two bars. Maroon is how strongly the plans call for it. Grey is how often job ads ask for it today. The space between them is the gap, shown as the number on the right.",
    doThis: "Switch to Largest gap at the top right to re-sort. Click any skill to open its details: why there is a gap, what to do about it, and quotes from the sources.",
  },
  {
    target: "learn",
    title: "Skills to train for",
    body: "The specific skills the sources mention most often, such as data analysis or project management. These are good targets for training programmes. The maroon part is linked to a gap.",
    doThis: "Hover over a skill to see which sectors need it.",
  },
  {
    target: "responses",
    title: "Step 7: how to fill the gaps",
    body: "Every skill gets one suggestion: hire from abroad, retrain current workers, develop Qatari talent, or already covered. Each box says when it applies and lists the top skills in it.",
    doThis: "Click a skill in any box to open its details.",
  },
  {
    target: "table",
    title: "Step 8: the full list",
    body: "Every skill that matches your filters, with its demand, job ads, gap and suggested response. The small squares show the gap in each of the five futures.",
    doThis: "Click a column name to sort. Click a row for its details.",
  },
  {
    target: "export",
    title: "Take the data with you",
    body: "Downloads exactly what the table shows, with your filters applied.",
    doThis: "Click Export CSV to open the list in Excel.",
  },
  {
    target: "benchmarks",
    title: "The global picture",
    body: "Figures from the World Economic Forum’s Future of Jobs Report 2025, for context. They cover the region and the world, not Qatar on its own.",
  },
  {
    target: "tour-button",
    title: "That’s the tour",
    body: "The More menu, next to this button, has the methodology, every source, the data download, the long-form story and a printable executive brief.",
    doThis: "Click Tour whenever you want to see this again.",
  },
];
