export const projectTemplates = {
  embedded: {
    name: "FlowDesk Mini 专注学习记录器",
    reason: "适合想走嵌入式或 AIoT 方向、但缺少可展示项目的学生。项目体量适中，可以串联屏幕 UI、计时逻辑、任务管理和本地状态保存。",
    techStack: ["ESP32 或 STM32", "LVGL", "按键或旋钮", "本地计时逻辑", "简单任务状态管理"],
    steps: ["先做 Web 原型或界面草图", "实现番茄钟计时逻辑", "加入任务选择功能", "加入学习时长统计", "整理 README 和演示视频"],
    resumeExpression: "基于 ESP32 + LVGL 实现桌面专注学习记录器，支持任务选择、番茄钟计时、学习时长统计和低干扰交互设计。",
  },
  cpp: {
    name: "C++ 学习任务管理器",
    reason: "适合希望从语法学习过渡到工程实践的学生，可以练习面向对象、文件存储、命令行交互和基础数据结构。",
    techStack: ["C++", "STL", "文件读写", "命令行交互", "Git"],
    steps: ["设计任务数据结构", "实现添加、删除、查询任务", "实现文件保存和读取", "加入简单统计功能", "整理项目文档"],
    resumeExpression: "使用 C++ 实现命令行任务管理器，支持任务增删改查、文件持久化和学习数据统计，强化 STL 与工程化实践。",
  },
  ros: {
    name: "ROS 小车仿真导航 Demo",
    reason: "适合想进入机器人方向的学生，用仿真环境完成可展示项目，降低真实硬件门槛。",
    techStack: ["Ubuntu", "ROS/ROS2", "Gazebo", "RViz", "C++/Python"],
    steps: ["安装 ROS 环境", "运行官方小车 Demo", "理解节点、话题和消息", "完成简单路径规划或导航实验", "录制演示视频并写 README"],
    resumeExpression: "基于 ROS 与 Gazebo 搭建小车仿真导航 Demo，完成机器人节点通信、传感器数据可视化和基础导航流程验证。",
  },
  aiot: {
    name: "ESP32 环境监测桌面助手",
    reason: "适合想做智能硬件或物联网方向的学生，能体现传感器采集、数据显示和网络通信能力。",
    techStack: ["ESP32", "温湿度传感器", "OLED/LVGL", "MQTT 或 HTTP", "Web 可视化"],
    steps: ["读取温湿度或光照数据", "在屏幕上显示数据", "通过 Wi-Fi 上传数据", "制作简单 Web 展示页面", "整理项目说明"],
    resumeExpression: "基于 ESP32 实现环境监测桌面助手，支持传感器数据采集、本地显示和网络上传，完成智能硬件端到端原型开发。",
  },
  unsure: {
    name: "个人学习仪表盘 Web Demo",
    reason: "适合暂时不确定方向的学生，先用低成本 Web 项目训练产品思维、前端开发和数据整理能力。",
    techStack: ["React", "Vite", "Tailwind CSS", "localStorage", "Markdown 导出"],
    steps: ["设计学习任务数据结构", "实现任务列表", "实现学习时间统计", "加入周复盘功能", "部署到 GitHub Pages 或 Vercel"],
    resumeExpression: "使用 React 构建个人学习仪表盘，支持任务管理、学习时长统计、周复盘和本地数据保存，提升前端工程化能力。",
  },
};
