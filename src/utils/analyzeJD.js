import { roleTemplates } from "../data/roleTemplates";

export function analyzeJD(jdText = "") {
  const text = jdText.toLowerCase();
  const scored = roleTemplates
    .filter((role) => role.id !== "unsure")
    .map((role) => {
      const matchedKeywords = role.keywords.filter((keyword) => text.includes(keyword.toLowerCase()));
      return { ...role, matchedKeywords, score: matchedKeywords.length };
    })
    .sort((a, b) => b.score - a.score);

  const best = scored[0]?.score > 0 ? scored[0] : roleTemplates.find((role) => role.id === "unsure");

  return {
    roleId: best.id,
    roleName: best.name,
    matchedKeywords: best.matchedKeywords || [],
    realWork: best.realWork,
    coreSkills: best.coreSkills,
    mustImprove: best.mustImprove,
    bonusSkills: best.bonusSkills,
    friendlyLevel: best.friendlyLevel,
  };
}
