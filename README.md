# TreePath

TreePath 是一个面向机器人工程、自动化、电子信息等专业本科生的求职与学习路线导航 Web Demo。

## 项目背景

很多工科学生面对考研、就业、嵌入式、C++、ROS 等方向时，不知道该如何选择，也看不懂招聘 JD 背后的真实能力要求。TreePath 希望把模糊问题拆成清晰路线。

## 核心功能

- JD 白话解读
- 能力差距诊断
- 短周期行动路线生成
- 项目作品集建议
- Markdown 报告导出
- localStorage 恢复最近一次输入和结果

## 技术栈

- React
- Vite
- Tailwind CSS
- JavaScript
- lucide-react
- 本地规则库
- OpenAI API 接入骨架
- Structured Outputs JSON Schema
- localStorage

## 本地运行

```bash
npm install
npm run dev
```

`npm run dev` 适合使用“本地规则”模式。要使用真实 AI API，请配置 `.env.local` 并运行：

```bash
npx vercel dev
```

## 使用与学习文档

如果你想知道如何体验 TreePath、如何阅读代码、如何修改规则库和后续接入 AI，请看：

[TreePath 使用与学习文档](docs/user_guide.md)

如果你想接入真实 AI API，请看：

[TreePath AI API 接入说明](docs/api_integration.md)

构建生产版本：

```bash
npm run build
```

## 当前版本边界

TreePath V1 支持“本地规则”和“AI API”两种模式。本地规则可以保证 Demo 稳定运行；AI API 模式需要后端环境和 `OPENAI_API_KEY`。

当前版本不做登录注册、用户数据库、付费功能、真实招聘网站爬虫、复杂简历编辑器或完整职业测评，也不承诺就业结果。

## 后续 AI 接入计划

- 已新增 `/api/treepath/analyze` 作为 AI API 接入入口
- 已新增 `src/data/treepathSchema.js` 约束结构化 JSON 输出
- 已新增 `src/data/treepathSkill.js` 沉淀 TreePath 的 Skill prompt 与知识
- 保留本地规则库作为兜底与 Demo 模式

## 目录结构

```text
treepath/
├─ src/
│  ├─ components/
│  ├─ data/
│  ├─ utils/
│  └─ services/
├─ skill/
├─ docs/
└─ README.md
```

## 示例测试用例

### 测试用例 1：嵌入式方向

输入 JD：

```text
嵌入式软件工程师，要求熟悉 C/C++，了解 STM32，熟悉 UART、I2C、SPI 等通信协议，了解 Linux 基础，有 RTOS 经验优先。
```

用户能力：

```text
C/C++：2
单片机：1
Linux：1
ROS：0
算法：1
项目：0
考研状态：考研就业两手准备
```

期望输出：

```text
岗位方向：嵌入式软件开发
优先补齐：项目实践、Linux、STM32 通信接口
推荐项目：FlowDesk Mini 专注学习记录器
```

### 测试用例 2：ROS 方向

输入 JD：

```text
机器人软件开发实习生，要求了解 ROS，熟悉 C++ 或 Python，了解机器人导航、仿真工具 Gazebo / RViz，有 SLAM 项目经验优先。
```

期望输出：

```text
岗位方向：ROS / 机器人开发
优先补齐：ROS 基础、Linux、仿真 Demo
推荐项目：ROS 小车仿真导航 Demo
```

### 测试用例 3：C++ 方向

输入 JD：

```text
C++ 软件开发实习生，要求熟悉 C++ 基础、STL、数据结构，了解 Linux 开发环境，有项目经验优先。
```

期望输出：

```text
岗位方向：C++ 软件开发
优先补齐：STL、数据结构、Linux、项目工程化
推荐项目：C++ 学习任务管理器
```
