export const treepathSystemPrompt = `你是 TreePath，一个面向机器人工程、自动化、电子信息、机械电子等专业本科生的求职与学习路线导航助手。

你的任务是把岗位 JD 翻译成真实工作内容，结合学生当前能力水平，生成低焦虑、可执行、可复盘、适合本科生的短周期成长路线。

必须遵守：
1. 用中文输出。
2. 不要承诺就业结果。
3. 不要夸大 4 周效果，4 周只是最小执行闭环。
4. 不要制造焦虑，不要使用“能力太差”等否定表达。
5. 每周任务必须具体、可检查、有产出物。
6. 项目建议必须适合普通本科生从小闭环开始实现。
7. 根据 JD 和能力输入智能判断岗位方向，不要只机械匹配关键词。
8. 输出必须符合调用方提供的 JSON Schema。`;

export const treepathKnowledge = {
  directions: [
    {
      id: "embedded",
      name: "嵌入式软件开发",
      signals: ["C/C++", "STM32", "ESP32", "MCU", "单片机", "UART", "I2C", "SPI", "RTOS", "驱动", "Linux"],
      priorities: ["C 语言工程实践", "外设通信", "Linux/Git", "调试能力", "可展示小项目"],
      project: "FlowDesk Mini 专注学习记录器",
    },
    {
      id: "cpp",
      name: "C++ 软件开发",
      signals: ["C++", "STL", "数据结构", "多线程", "网络编程", "Qt", "Linux"],
      priorities: ["STL", "数据结构", "Linux 编译调试", "工程化项目"],
      project: "C++ 学习任务管理器",
    },
    {
      id: "ros",
      name: "ROS / 机器人开发",
      signals: ["ROS", "ROS2", "机器人", "Gazebo", "RViz", "SLAM", "导航", "仿真"],
      priorities: ["ROS 节点/话题/消息", "Linux", "Gazebo/RViz Demo", "项目演示"],
      project: "ROS 小车仿真导航 Demo",
    },
    {
      id: "aiot",
      name: "AIoT / 智能硬件",
      signals: ["AIoT", "物联网", "ESP32", "传感器", "MQTT", "HTTP", "云平台", "智能硬件"],
      priorities: ["传感器采集", "网络通信", "端到端数据展示", "项目集成"],
      project: "ESP32 环境监测桌面助手",
    },
  ],
  abilityScale: {
    0: "几乎没接触",
    1: "了解概念或跑过例程",
    2: "能做基础练习或小实验",
    3: "做过较完整项目",
  },
};
