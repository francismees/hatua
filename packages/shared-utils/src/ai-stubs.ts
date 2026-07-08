// AI stub interfaces. These build the seams, not the models. Every function returns a
// believable canned result after a short simulated latency so the calling UI can show a
// "Hatua is polishing this" state. When a real model is wired later, only these bodies
// change and no screen needs to move.

// Mirrors DevelopmentCategory in @hatua/shared-types. Inlined here to match the existing
// shared-utils convention of not creating a cross-package composite dependency.
export type SuggestedCategory =
  | "kindness"
  | "social_engagement"
  | "emotional_regulation"
  | "manners"
  | "participation"
  | "independence"
  | "language_and_literacy"
  | "numeracy_and_reasoning"
  | "creative_expression"
  | "motor_skills"
  | "hygiene_and_self_care"
  | "health_and_routine"
  | "general_observation";

function delay<T>(value: T, minMs = 300, maxMs = 900): Promise<T> {
  // Deterministic-ish latency without Math.random dependence at module load.
  const span = maxMs - minMs;
  const ms = minMs + Math.floor((Date.now() % 7) / 7 * span);
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export interface TermReportDraft {
  childName: string;
  domains: { domain: string; narrative: string }[];
  closing: string;
}

// Returns a plausible classroom observation as if dictated by a teacher mid-activity.
export async function transcribeVoice(_audio?: unknown): Promise<string> {
  return delay(
    "She spent most of circle time listening carefully, then put her hand up to name the animal in the story. A lovely moment of growing confidence."
  );
}

// Light corrections only. This must preserve the teacher's voice: fix obvious typos and
// spacing, never elevate the register or rewrite phrasing.
export async function polishGrammar(text: string): Promise<string> {
  const cleaned = text
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?])/g, "$1")
    .trim();
  const capitalised = cleaned.length > 0 ? cleaned[0].toUpperCase() + cleaned.slice(1) : cleaned;
  return delay(capitalised);
}

// Suggests one development category from the observation text. Keyword-matched for a
// believable demo; the future model will do this properly.
export async function suggestCategory(text: string): Promise<SuggestedCategory> {
  const t = text.toLowerCase();
  const rules: [RegExp, SuggestedCategory][] = [
    [/count|number|sort|pattern|shape/, "numeracy_and_reasoning"],
    [/word|letter|read|story|name|talk|sentence/, "language_and_literacy"],
    [/paint|draw|colour|build|create|music|dance/, "creative_expression"],
    [/run|climb|balance|pencil|grip|scissors|jump/, "motor_skills"],
    [/share|friend|help|kind|comfort/, "kindness"],
    [/wait|turn|calm|settle|upset/, "emotional_regulation"],
    [/wash|toilet|tidy|dress|feed/, "hygiene_and_self_care"]
  ];
  const match = rules.find(([re]) => re.test(t));
  return delay(match ? match[1] : "general_observation");
}

// Two to three short, warm paragraphs from a teacher's end-of-day bullet points.
export async function draftDailySummary(bullets: string[]): Promise<string> {
  const focus = bullets[0]?.trim() || "a full and happy day of play and discovery";
  return delay(
    `Today was ${focus}. The children moved between activities with real energy, and there were plenty of small moments worth celebrating.\n\n` +
      `We saw growing independence at snack time and lovely cooperation during group play. A few children took the lead in ways that felt new for them.\n\n` +
      `Thank you for sharing your little ones with us today. We are looking forward to tomorrow.`
  );
}

// A short warm weekly summary for parents.
export async function draftWeeklySummary(_weekData?: unknown): Promise<string> {
  return delay(
    `This week the Sunflowers explored our sunshine and warmth theme through art, story, and outdoor play.\n\n` +
      `Language and early writing featured strongly, with several children practising letter formation and naming what they had made. Outdoor sessions supported balance, counting, and gentle turn-taking.\n\n` +
      `Next week we move into our garden project. A reminder that Wear Yellow Day is on Wednesday.`
  );
}

// A structured term report draft across the four developmental domains.
export async function draftTermReport(childData: { childName?: string }): Promise<TermReportDraft> {
  const childName = childData.childName || "Your child";
  return delay({
    childName,
    domains: [
      {
        domain: "Social and Emotional",
        narrative: `${childName} has settled beautifully into the class and now seeks out friends for shared play. Emotional regulation continues to grow, with fewer moments of frustration and more self-soothing.`
      },
      {
        domain: "Behaviour and Conduct",
        narrative: `${childName} follows classroom routines with confidence and often helps to tidy without being asked. Turn-taking during group activities is a clear strength.`
      },
      {
        domain: "Learning and Cognitive",
        narrative: `Language is expanding quickly, with full sentences used to describe artwork and events. Early numeracy shows in confident counting and simple sorting.`
      },
      {
        domain: "Physical and Practical",
        narrative: `Fine motor control is developing well through drawing and threading. Gross motor confidence shows in climbing and balancing outdoors.`
      }
    ],
    closing: `It has been a joy to watch ${childName} grow this term. We look forward to the next steps together.`
  });
}
