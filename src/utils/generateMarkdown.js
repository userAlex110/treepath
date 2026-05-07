import { skillMatrix } from "../data/skillMatrix";

export function generateMarkdown({ jdText, jdAnalysis, abilityInput, abilityResult, actionPlan, projectSuggestion }) {
  if (!jdAnalysis || !abilityResult) {
    return "# TreePath 个人成长路线报告\n\n完成 JD 解读和能力诊断后，这里会生成完整 Markdown 报告。";
  }

  const abilityLines = Object.entries(skillMatrix)
    .map(([key, item]) => `- ${item.label}：${abilityInput[key]} / 3（${item.levels[abilityInput[key]]}）`)
    .join("\n");

  return `# TreePath 个人成长路线报告

## 1. 目标岗位

${jdAnalysis.roleName}

原始 JD：

> ${jdText.replace(/\n/g, "\n> ")}

## 2. 岗位白话解读

这个岗位真实在做什么：
${list(jdAnalysis.realWork)}

核心技能：
${list(jdAnalysis.coreSkills)}

应届生优先补：
${numbered(jdAnalysis.mustImprove)}

加分项：
${list(jdAnalysis.bonusSkills)}

应届友好度：${jdAnalysis.friendlyLevel}

## 3. 当前能力画像

平均能力分：${abilityResult.averageScore} / 3

${abilityLines}

当前优势：
${list(abilityResult.strengths)}

当前短板：
${list(abilityResult.weaknesses)}

## 4. 能力差距与优先级

优先补齐：
${numbered(abilityResult.priorities)}

风险提醒：
${abilityResult.risk}

建议策略：
${abilityResult.strategy}

## 5. 短周期行动路线

${actionPlan
  .map(
    (week) => `### 第 ${week.week} 周：${week.theme}

目标：${week.goal}

任务：
${list(week.tasks)}

检查方式：
${list(week.check)}

产出物：
${list(week.output)}`,
  )
  .join("\n\n")}

## 6. 推荐项目作品集

推荐项目：${projectSuggestion.name}

为什么适合你：
${projectSuggestion.reason}

技术栈：
${list(projectSuggestion.techStack)}

实现步骤：
${numbered(projectSuggestion.steps)}

简历表达：
${projectSuggestion.resumeExpression}

## 7. 下一步建议

先完成第 1 周和第 2 周，保证有一个能运行、能截图、能写进 README 的最小成果。TreePath 的 4 周路线是一个短周期执行闭环，不代表 4 周内掌握复杂技能。`;
}

function list(items = []) {
  return items.map((item) => `- ${item}`).join("\n");
}

function numbered(items = []) {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}
