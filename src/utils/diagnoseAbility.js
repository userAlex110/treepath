import { skillMatrix } from "../data/skillMatrix";

const labels = {
  cpp: "C/C++ 基础",
  mcu: "嵌入式实践",
  linux: "Linux 工程能力",
  ros: "ROS / 机器人基础",
  algorithm: "算法与数据结构",
  project: "项目展示能力",
};

const targetPriority = {
  embedded: ["完成一个可展示小项目", "补 STM32/ESP32 通信接口", "补 Linux 与 Git 流程"],
  cpp: ["把 C++ 用到真实项目中", "补 STL 与数据结构", "熟悉 Linux 编译调试"],
  ros: ["跑通 ROS/Gazebo 仿真 Demo", "补 Linux 与 ROS 基础", "整理机器人项目演示"],
  aiot: ["做一个端到端智能硬件小项目", "补传感器采集与网络通信", "加入 Web 展示或数据记录"],
  unsure: ["先选择一个方向试跑 4 周", "完成一个低成本可展示项目", "记录每周复盘"],
};

export function diagnoseAbility(input) {
  const keys = Object.keys(skillMatrix);
  const averageScore = Number((keys.reduce((sum, key) => sum + Number(input[key] || 0), 0) / keys.length).toFixed(2));
  const strengths = keys
    .filter((key) => Number(input[key]) >= 2)
    .map((key) => `${labels[key]}已有一定基础`);
  const weaknesses = keys
    .filter((key) => Number(input[key]) <= 1)
    .map((key) => `${labels[key]}偏弱`);

  const priorities = [...new Set([...(targetPriority[input.target] || targetPriority.unsure), ...(input.project <= 1 ? ["把项目 README、截图和演示补齐"] : [])])].slice(0, 4);

  const risk =
    averageScore < 1.2
      ? "当前阶段更适合先做小闭环，不建议同时铺开太多方向。"
      : "基础已经有起点，下一步重点是把知识串成可展示项目。";

  return {
    averageScore,
    strengths: strengths.length ? strengths : ["愿意主动梳理方向，本身就是很好的起点"],
    weaknesses: weaknesses.length ? weaknesses : ["短板不明显，建议继续加强项目表达和复盘"],
    priorities,
    risk,
    strategy: `你不需要同时把所有方向都学完。第一阶段先围绕“${targetLabel(input.target)}”做一个能运行、能截图、能写 README 的小项目，再用项目反推基础能力。`,
    readableLevels: Object.fromEntries(keys.map((key) => [key, skillMatrix[key].levels[input[key]] || skillMatrix[key].levels[0]])),
  };
}

function targetLabel(target) {
  return {
    embedded: "嵌入式软件",
    cpp: "C++ 软件开发",
    ros: "ROS / 机器人开发",
    aiot: "AIoT / 智能硬件",
    unsure: "暂时不确定",
  }[target];
}
