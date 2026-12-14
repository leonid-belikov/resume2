import AboutHero from "../_components/AboutHero";
import AboutHighlights from "../_components/AboutHighlights";
import AboutSummary from "../_components/AboutSummary";
import type { ViewMode } from "../_content/about";

// Fixed until the before/now switch is added.
const MODE: ViewMode = "now";

export default function About() {
  return (
    <main className="flex flex-1 flex-col pb-8">
      <AboutHero mode={MODE} />
      <AboutSummary mode={MODE} />
      <AboutHighlights mode={MODE} />
    </main>
  );
}
