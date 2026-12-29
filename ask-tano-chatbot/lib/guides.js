// The places TanoLLM can send Bogeys (the small pink triangles on tanodsgn.com). Desktop only.
// The Bogey box (tanodsgn.com repo, bogeys/bogey-box.js, GUIDES) owns the spots and labels; this says what is there.
// To add one, add it in both files under the same id.
const GUIDES = {
  "home-espial": "the Espial Industries project link, the best place to start",
  "home-dewaynes": "the DeWayne's project link, his newest work",
  "home-archive": "the Archive link, all his work",
  "espial-ai": "the Espial AI design pipeline",
  "espial-process": "behind the scenes of Espial",
  "espial-idea": "the full abstract, the idea behind Espial",
  "uscs-prototypes": "the website prototypes, how buyers find parts",
  "uscs-rebrand": "the 2026 rebrand",
  "uscs-results": "the solution and results",
  "cutlass-shoots": "behind the scenes on the photoshoots",
  "cutlass-alternates": "the alternate directions",
  "cutlass-story": "the full project overview",
  "wbc-overview": "the short overview of the spread",
  "wbc-story": "the full project statement",
  "pit26-walk": "the link to walk through the 3D gym",
  "pit26-campaign": "the campaign photography",
  "pit26-process": "behind the scenes, how it was built",
  "dewaynes-site": "the link to the live DeWayne's site",
  "dewaynes-audit": "the old site next to the new one",
  "dewaynes-timeline": "the interactive About Us timeline",
  "about-experience": "his experience",
  "about-resume": "his resume link",
  "about-email": "his email address",
  "chess-mode": "the Mode bar, where 2 Player and 4 Player chess are",
  "chess-eval": "the eval bar button, who's winning",
};

// The widget sends the ids that work on the page the visitor is on. Only known ids get through, so nothing
// a visitor sends ends up in the prompt. Returns "" when there is nothing to point at.
export function guideNote(ids) {
  if (!Array.isArray(ids)) return "";
  const here = [...new Set(ids)].filter((id) => typeof id === "string" && Object.hasOwn(GUIDES, id)).slice(0, 3);
  if (!here.length) return "";
  return `Bogeys: you can send small pink triangles to point at things on the page this visitor has open. Places on this page:
${here.map((id) => `- ${id}: ${GUIDES[id]}`).join("\n")}
When the visitor asks to be shown something, where something is, or where to start, or when your answer is mainly about
one of these places, add a line after the answer with %%GUIDE:id%% for each that fits, before the ${"%%FOLLOWUPS%%"} line.
Never use an id that isn't listed here, and skip this when none fits. If you send one, you can say you're pointing it out.`;
}
