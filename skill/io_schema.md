# TreePath 输入输出协议

## 输入

```json
{
  "jdText": "岗位 JD 文本",
  "abilityInput": {
    "target": "embedded",
    "cpp": 2,
    "mcu": 1,
    "linux": 1,
    "ros": 0,
    "algorithm": 1,
    "project": 0,
    "examStatus": "考研就业两手准备"
  }
}
```

## 输出

```json
{
  "jdAnalysis": {
    "roleId": "embedded",
    "roleName": "嵌入式软件开发",
    "matchedKeywords": ["STM32", "UART", "I2C"],
    "realWork": ["编写 MCU 或 Linux 端控制逻辑"],
    "coreSkills": ["C/C++", "STM32/ESP32", "Linux 基础"],
    "mustImprove": ["一个可展示的嵌入式小项目"],
    "bonusSkills": ["RTOS", "ROS"],
    "friendlyLevel": "中等"
  },
  "abilityResult": {
    "averageScore": 0.83,
    "strengths": ["C/C++ 基础已有一定基础"],
    "weaknesses": ["项目展示能力偏弱"],
    "priorities": ["完成一个可展示小项目"],
    "risk": "当前阶段更适合先做小闭环。",
    "strategy": "先围绕主方向做一个能运行、能截图、能写 README 的小项目。",
    "readableLevels": {
      "cpp": "能做基础题",
      "mcu": "点灯或跑过例程",
      "linux": "会基础命令",
      "ros": "没接触过",
      "algorithm": "会基础语法题",
      "project": "没有可展示项目"
    }
  },
  "actionPlan": [
    {
      "week": 1,
      "theme": "岗位理解与基础补齐",
      "goal": "看懂目标岗位要求，补齐最基础能力。",
      "tasks": ["整理岗位 JD 关键词"],
      "check": ["能用自己的话解释岗位"],
      "output": ["岗位关键词笔记"]
    }
  ],
  "projectSuggestion": {
    "name": "FlowDesk Mini 专注学习记录器",
    "reason": "适合缺少可展示项目的嵌入式方向学生。",
    "techStack": ["ESP32 或 STM32", "LVGL"],
    "steps": ["先做 Web 原型或界面草图"],
    "resumeExpression": "基于 ESP32 + LVGL 实现桌面专注学习记录器。",
    "fitNote": "这次建议把可展示放在第一位。"
  }
}
```
