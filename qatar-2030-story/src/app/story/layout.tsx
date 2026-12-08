import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The story: is Qatar hiring for its 2030 economy?",
  description:
    "The long-form version of the Qatar 2030 skills analysis: what national strategies ask for, what employers hire for today, and where the two differ across five futures.",
};

/** The scroll story uses the same Inter typeface as the rest of the site. */
export default function StoryLayout({ children }: { children: React.ReactNode }) {
  return <div className="story-scope">{children}</div>;
}
