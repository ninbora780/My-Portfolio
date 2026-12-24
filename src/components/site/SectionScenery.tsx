import { PortfolioScenery } from "./PortfolioScenery";

/** Reuse the Skills environment on the About and Work sections, without its moon. */
export function SectionScenery({ section }: { section: "about" | "work" }) {
  return <PortfolioScenery sceneId={section} />;
}
