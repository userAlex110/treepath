import { projectTemplates } from "../data/projectTemplates";

export function recommendProject(target = "unsure", abilityResult) {
  const project = projectTemplates[target] || projectTemplates.unsure;
  return {
    ...project,
    fitNote: abilityResult?.weaknesses?.includes("项目展示能力偏弱")
      ? "这次建议把“可展示”放在第一位：能运行、能截图、能解释，比一开始追求复杂更重要。"
      : "你已有一些基础，可以把项目做得更完整一些，重点强化工程化和表达。",
  };
}
