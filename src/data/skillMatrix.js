export const targetOptions = [
  { id: "embedded", label: "嵌入式软件" },
  { id: "cpp", label: "C++ 软件开发" },
  { id: "ros", label: "ROS / 机器人开发" },
  { id: "aiot", label: "AIoT / 智能硬件" },
  { id: "unsure", label: "暂时不确定" },
];

export const skillMatrix = {
  cpp: {
    label: "C/C++ 基础",
    levels: ["几乎没学", "学过语法", "能做基础题", "做过小项目"],
  },
  mcu: {
    label: "STM32 / ESP32 / 单片机",
    levels: ["没接触过", "点灯或跑过例程", "做过传感器/屏幕/通信小实验", "做过完整项目"],
  },
  linux: {
    label: "Linux 基础",
    levels: ["没用过", "会基础命令", "能编译运行程序", "能进行开发调试"],
  },
  ros: {
    label: "ROS / 机器人基础",
    levels: ["没接触过", "看过概念或视频", "跑过 Demo", "做过仿真或机器人项目"],
  },
  algorithm: {
    label: "算法与数据结构",
    levels: ["没开始", "会基础语法题", "能做常见题型", "系统刷过题"],
  },
  project: {
    label: "项目经历",
    levels: ["没有可展示项目", "只有课程作业", "有一个小项目", "有完整项目和文档"],
  },
};

export const examStatusOptions = ["准备考研", "就业优先", "考研就业两手准备", "还没想清楚"];
