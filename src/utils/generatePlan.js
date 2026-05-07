export function generatePlan(jdAnalysis, abilityResult, abilityInput) {
  const roleName = jdAnalysis?.roleName || "目标岗位";
  const weakProject = Number(abilityInput.project) <= 1;
  const weakLinux = Number(abilityInput.linux) <= 1;

  return [
    {
      week: 1,
      theme: `岗位理解与${abilityInput.target === "cpp" ? "C++" : "基础"}补齐`,
      goal: `看懂${roleName}要求，先补最影响入门的基础能力。`,
      tasks: ["整理岗位 JD 中出现的技能关键词", ...(weakLinux ? ["每天练习 20 分钟 Linux 命令和 Git 基础"] : ["复盘已有 Linux/Git 使用流程"]), "完成 3 个小练习并提交到仓库"],
      check: ["能用自己的话解释岗位真实在做什么", "能说出 3 个关键词为什么重要", "仓库里有可运行练习代码"],
      output: ["岗位关键词笔记", "基础练习文件夹", "第一周复盘"],
    },
    {
      week: 2,
      theme: "最小项目实践",
      goal: "完成一个小项目的最小可运行版本，先建立信心。",
      tasks: ["确定项目题目和最小功能", "搭建项目结构", "实现一个核心闭环", "记录遇到的问题和解决过程"],
      check: ["项目能在本地运行", "核心功能可以演示", "README 有运行步骤"],
      output: ["项目 Demo", "README 初稿", "关键代码截图"],
    },
    {
      week: 3,
      theme: "工程化与文档整理",
      goal: "让项目更像一个可以给同学、老师或面试官看的作品。",
      tasks: ["整理代码结构和命名", "补充异常处理或边界提示", "完善 README", "补截图或录屏"],
      check: ["别人能根据 README 运行项目", "项目有截图或演示视频", weakProject ? "能讲清楚项目从 0 到 1 的过程" : "能讲清楚关键技术取舍"],
      output: ["完整 README", "项目截图/录屏", "问题复盘清单"],
    },
    {
      week: 4,
      theme: "简历表达与复盘",
      goal: "把项目转化为简历表达和面试表达。",
      tasks: ["写项目背景、技术栈和职责", "总结 2 个技术难点", "准备 5 个面试问题", "决定下一个 4 周周期的主方向"],
      check: ["能 2 分钟讲清项目", "完成简历项目描述", "知道下一个周期优先补什么"],
      output: ["项目简历描述", "面试问答清单", "下一周期计划"],
    },
  ];
}
