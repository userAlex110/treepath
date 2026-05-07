# TreePath — Code Wiki

> 本文档是 TreePath 项目的完整技术百科，涵盖架构设计、模块职责、关键函数、数据流、依赖关系与扩展指南。
> 版本：V1 ｜ 最后更新：2026-05-07

---

## 目录

1. [项目概览](#1-项目概览)
2. [技术栈](#2-技术栈)
3. [整体架构](#3-整体架构)
4. [目录结构](#4-目录结构)
5. [模块职责](#5-模块职责)
6. [关键类与函数详解](#6-关键类与函数详解)
7. [数据流](#7-数据流)
8. [依赖关系](#8-依赖关系)
9. [项目运行方式](#9-项目运行方式)
10. [配置说明](#10-配置说明)
11. [扩展指南](#11-扩展指南)
12. [文件索引速查](#12-文件索引速查)

---

## 1. 项目概览

**TreePath** 是一个面向机器人工程、自动化、电子信息、机械电子等专业本科生的 **求职与学习路线导航 Web Demo**。

### 核心目标

将学生面对考研/就业时的模糊问题，拆解为可执行、可复盘、可展示的最小闭环：

```
输入目标岗位 JD
    ↓
选择当前能力状态
    ↓
生成岗位白话解读
    ↓
生成能力差距分析
    ↓
生成短周期行动路线（默认 4 周）
    ↓
推荐项目作品集方向
    ↓
导出 Markdown 成长报告
```

### 版本定位

- **V1 为前端静态 Demo**，不接真实后端数据库
- 支持**本地规则库**和**AI API**两种分析模式
- 为后续接入真实 AI API 预留完整结构

---

## 2. 技术栈

| 层级 | 技术 | 版本 | 用途 |
|------|------|------|------|
| 框架 | React | ^19.2.5 | UI 组件与状态管理 |
| 构建 | Vite | ^8.0.10 | 开发服务器与生产构建 |
| 样式 | Tailwind CSS | ^4.2.4 | 原子化 CSS |
| 图标 | lucide-react | ^1.11.0 | SVG 图标库 |
| AI SDK | openai | ^6.34.0 | OpenAI Responses API |
| 规范 | ESLint | ^10.2.1 | 代码检查 |
| 平台 | Vercel Serverless | — | AI API 后端托管 |
| 存储 | localStorage | — | 前端状态持久化 |

### 版本说明

- 使用 **ES Module** (`"type": "module"`)
- React 采用 **StrictMode**
- Tailwind CSS v4 通过 `@tailwindcss/vite` 插件集成
- 未使用 React Router（单页滚动布局）

---

## 3. 整体架构

TreePath 采用**分层架构**，从上到下分为：

```
┌─────────────────────────────────────────┐
│  表现层 (Presentation)                    │
│  ├─ Header / HeroSection / StepGuide      │
│  ├─ JDAnalyzer / AbilityForm              │
│  ├─ AbilityResult / ActionPlan            │
│  ├─ ProjectSuggestion / ReportPreview     │
│  └─ Footer                                │
├─────────────────────────────────────────┤
│  状态管理层 (State Management)            │
│  └─ App.jsx (单一状态中枢)                │
├─────────────────────────────────────────┤
│  业务逻辑层 (Business Logic)              │
│  ├─ analyzeJD — 岗位方向识别              │
│  ├─ diagnoseAbility — 能力画像诊断        │
│  ├─ generatePlan — 4 周路线生成           │
│  ├─ recommendProject — 项目推荐           │
│  └─ generateMarkdown — 报告拼装           │
├─────────────────────────────────────────┤
│  数据层 (Data Layer)                      │
│  ├─ roleTemplates — 岗位模板库            │
│  ├─ skillMatrix — 能力等级定义            │
│  ├─ projectTemplates — 项目推荐库         │
│  ├─ sampleJD — 示例 JD                    │
│  ├─ treepathSkill — AI Prompt & 知识      │
│  └─ treepathSchema — JSON Schema 约束     │
├─────────────────────────────────────────┤
│  服务层 (Service Layer)                   │
│  ├─ treepathAiClient.js — AI API 客户端   │
│  └─ aiClient.placeholder.js — 占位文件    │
├─────────────────────────────────────────┤
│  AI API 层 (Serverless Backend)           │
│  └─ api/treepath/analyze.js               │
│     (Vercel Serverless Function)          │
├─────────────────────────────────────────┤
│  持久化层 (Persistence)                   │
│  └─ storage.js (localStorage)             │
└─────────────────────────────────────────┘
```

### 设计原则

1. **单一状态中枢**：所有业务状态集中在 `App.jsx`，通过 props 向下传递
2. **纯函数工具层**：`utils/` 中的函数均为纯函数，输入确定则输出确定
3. **双模式兼容**：本地规则与 AI API 两条链路并行，AI 失败自动回退本地
4. **结构化输出**：AI 模式通过 JSON Schema 约束输出，前端可直接渲染
5. **低耦合组件**：组件只负责展示和事件转发，不直接调用业务逻辑

---

## 4. 目录结构

```
treepath/
│
├─ README.md                          # 项目总览与快速开始
├─ package.json                       # 依赖与脚本定义
├─ index.html                         # HTML 入口模板
├─ vite.config.js                     # Vite 构建配置
├─ tailwind.config.js                 # Tailwind CSS 配置（v4 兼容模式）
├─ postcss.config.js                  # PostCSS 配置
├─ eslint.config.js                   # ESLint 规则配置
├─ .env.example                       # 环境变量示例
├─ .gitignore                         # Git 忽略规则
│
├─ src/
│  ├─ main.jsx                        # React 应用挂载入口
│  ├─ App.jsx                         # 根组件 / 状态中枢
│  ├─ index.css                       # 全局样式与自定义 CSS 类
│  │
│  ├─ components/                     # UI 组件（10 个）
│  │  ├─ Header.jsx                   # 顶部导航栏
│  │  ├─ HeroSection.jsx              # 首页 Hero 区域
│  │  ├─ StepGuide.jsx                # 5 步使用流程
│  │  ├─ JDAnalyzer.jsx              # JD 输入与解读结果
│  │  ├─ AbilityForm.jsx              # 能力诊断表单
│  │  ├─ AbilityResult.jsx            # 能力画像结果展示
│  │  ├─ ActionPlan.jsx               # 4 周行动路线
│  │  ├─ ProjectSuggestion.jsx        # 项目作品集建议
│  │  ├─ ReportPreview.jsx            # Markdown 报告预览与导出
│  │  └─ Footer.jsx                   # 页脚
│  │
│  ├─ data/                           # 数据与规则库（7 个文件）
│  │  ├─ roleTemplates.js             # 岗位方向模板库
│  │  ├─ skillMatrix.js               # 能力诊断矩阵定义
│  │  ├─ projectTemplates.js          # 项目推荐模板库
│  │  ├─ sampleJD.js                  # 示例岗位 JD
│  │  ├─ defaultAbilityInput.js       # 默认能力输入值
│  │  ├─ treepathSkill.js             # AI Skill Prompt + 知识
│  │  └─ treepathSchema.js            # AI 结构化输出 JSON Schema
│  │
│  ├─ utils/                          # 业务逻辑工具函数（6 个）
│  │  ├─ analyzeJD.js                 # JD 文本分析与岗位识别
│  │  ├─ diagnoseAbility.js           # 能力诊断与画像生成
│  │  ├─ generatePlan.js              # 4 周行动路线生成
│  │  ├─ recommendProject.js          # 项目推荐匹配
│  │  ├─ generateMarkdown.js          # Markdown 报告生成
│  │  └─ storage.js                   # localStorage 读写封装
│  │
│  └─ services/                       # 服务层（2 个文件）
│     ├─ treepathAiClient.js          # AI API 调用客户端
│     └─ aiClient.placeholder.js      # AI 占位（V1 原始版本）
│
├─ api/                               # Vercel Serverless API
│  └─ treepath/
│     └─ analyze.js                   # OpenAI Responses API 后端
│
├─ skill/                             # TreePath Skill 能力包
│  ├─ SKILL.md                        # Skill 能力定义文档
│  ├─ prompt.md                       # 基础提示词
│  ├─ io_schema.md                    # 输入输出协议
│  ├─ knowledge/                      # 方向知识库
│  │  ├─ embedded_path.md             # 嵌入式方向学习路径
│  │  ├─ cpp_path.md                  # C++ 方向学习路径
│  │  ├─ linux_path.md                # Linux 方向学习路径
│  │  ├─ ros_path.md                  # ROS 方向学习路径
│  │  └─ project_ideas.md             # 项目灵感集
│  └─ examples/                       # 示例输出
│     ├─ jd_analysis_example.md
│     ├─ ability_diagnosis_example.md
│     └─ action_plan_example.md
│
├─ docs/                              # 项目文档
│  ├─ CODE_WIKI.md                    # 本文件：技术百科
│  ├─ user_guide.md                   # 用户使用与学习文档
│  ├─ api_integration.md              # AI API 接入说明
│  ├─ competition_post_draft.md       # 参赛帖草稿
│  └─ screenshots/                    # 截图素材
│     ├─ treepath-concept.png
│     ├─ treepath-desktop.png
│     └─ treepath-mobile.png
│
├─ public/                            # 静态资源（构建后复制到根）
│
├─ dist/                              # Vite 生产构建输出
│
└─ node_modules/                      # npm 依赖
```

---

## 5. 模块职责

### 5.1 入口层

#### `src/main.jsx`

- **职责**：React 应用挂载点
- **行为**：使用 `createRoot` 将 `<App />` 渲染到 `#root` DOM 节点，包裹 `StrictMode`
- **依赖**：react, react-dom, App.jsx, index.css

### 5.2 状态管理层

#### `src/App.jsx`

- **职责**：整个应用的唯一状态中枢和数据流调度器
- **维护的状态**：

| 状态名 | 类型 | 说明 |
|--------|------|------|
| `jdText` | `string` | 用户输入的岗位 JD 原文 |
| `jdAnalysis` | `object \| null` | JD 分析结果（岗位方向、技能等） |
| `abilityInput` | `object` | 用户能力诊断表单数据 |
| `abilityResult` | `object \| null` | 能力诊断结果（优势、短板、优先级） |
| `actionPlan` | `array` | 4 周行动路线 |
| `projectSuggestion` | `object \| null` | 推荐项目信息 |
| `analysisMode` | `"local" \| "ai"` | 分析模式切换 |
| `isGenerating` | `boolean` | AI 生成加载状态 |
| `aiError` | `string` | AI 调用错误提示 |

- **核心方法**：
  - `handleAnalyzeJD(text)`：分析 JD（根据 mode 走本地或 AI 链路）
  - `handleGenerateRoute(input, jdText)`：生成完整路线（诊断 + 计划 + 项目）
  - `useEffect` + `saveTreePathState`：状态变更时自动持久化到 localStorage
  - `useMemo` + `generateMarkdown`：根据全量状态派生 Markdown 报告

- **UI 布局**：单页滚动式，各功能模块顺序排列：
  ```
  Header → HeroSection → StepGuide → JDAnalyzer → [AbilityForm | AbilityResult]
  → ActionPlan → ProjectSuggestion → ReportPreview → Footer
  ```

### 5.3 组件层

所有组件均为**函数组件**，接收 props 渲染 UI，通过回调向上传递事件。

| 组件 | 核心 Props | 核心回调 | 职责 |
|------|-----------|---------|------|
| `Header` | — | — | 固定顶部导航，含锚点跳转和 CTA 按钮 |
| `HeroSection` | `onStart: () => void` | `onStart` | 首屏介绍 + 演示卡片预览 |
| `StepGuide` | — | — | 5 步使用流程卡片 |
| `JDAnalyzer` | `jdText`, `jdAnalysis`, `analysisMode`, `isGenerating`, `aiError` | `setJdText`, `onAnalyze`, `setAnalysisMode` | JD 文本输入、模式切换、结果展示 |
| `AbilityForm` | `abilityInput`, `isGenerating` | `setAbilityInput`, `onGenerate` | 能力诊断表单（目标方向 + 6 项能力 + 考研状态） |
| `AbilityResult` | `result`, `abilityInput` | — | 能力画像可视化（平均分、进度条、优势/短板/优先级） |
| `ActionPlan` | `actionPlan` | — | 4 周行动路线卡片展示 |
| `ProjectSuggestion` | `project` | — | 推荐项目详情（技术栈、步骤、简历表达） |
| `ReportPreview` | `markdown`, `canExport` | — | Markdown 预览 + 复制/下载 |
| `Footer` | — | — | 页脚声明 |

### 5.4 数据层

#### `src/data/roleTemplates.js`

- **导出**：`roleTemplates: Array<RoleTemplate>`
- **职责**：定义 5 个岗位方向（embedded / cpp / ros / aiot / unsure）的关键词、真实工作内容、核心技能、加分项等
- **结构**：
  ```ts
  interface RoleTemplate {
    id: string;           // 方向标识
    name: string;         // 方向名称
    keywords: string[];   // 识别关键词
    realWork: string[];   // 真实工作内容
    coreSkills: string[]; // 核心技能
    mustImprove: string[];// 应届生优先补
    bonusSkills: string[];// 加分项
    friendlyLevel: string;// 应届友好度
  }
  ```

#### `src/data/skillMatrix.js`

- **导出**：`targetOptions`, `skillMatrix`, `examStatusOptions`
- **职责**：定义能力诊断表单的所有选项
- **能力维度**：cpp / mcu / linux / ros / algorithm / project（6 项，每项 0-3 级）

#### `src/data/projectTemplates.js`

- **导出**：`projectTemplates: Record<roleId, ProjectTemplate>`
- **职责**：按方向推荐 5 个项目模板，含技术栈、实现步骤、简历表达

#### `src/data/treepathSkill.js`

- **导出**：`treepathSystemPrompt`, `treepathKnowledge`
- **职责**：AI 模式的核心提示词和知识摘要
- **用途**：被 `api/treepath/analyze.js` 直接引用，注入到 OpenAI 对话中

#### `src/data/treepathSchema.js`

- **导出**：`treepathResponseSchema`
- **职责**：OpenAI Responses API 的 `json_schema` 格式约束定义
- **用途**：确保 AI 输出严格符合前端渲染所需的字段结构

### 5.5 工具函数层

所有工具函数均为**纯函数**，无外部副作用（除 `storage.js`）。

#### `src/utils/analyzeJD.js`

- **输入**：`jdText: string`
- **输出**：`JDAnalysisResult`
- **算法**：
  1. 文本转小写
  2. 遍历 `roleTemplates`（排除 unsure），统计每个方向的关键词命中数
  3. 按命中数降序排列
  4. 取最高分方向；若无命中则返回 `unsure`
- **复杂度**：O(n × m)，n 为模板数，m 为关键词总数

#### `src/utils/diagnoseAbility.js`

- **输入**：`abilityInput: object`
- **输出**：`AbilityResult`
- **算法**：
  1. 计算 6 项能力的平均分
  2. ≥2 分标记为"优势"，≤1 分标记为"短板"
  3. 根据目标方向从 `targetPriority` 取优先级建议
  4. 生成风险提醒与策略文案

#### `src/utils/generatePlan.js`

- **输入**：`jdAnalysis`, `abilityResult`, `abilityInput`
- **输出**：`ActionPlan[]`（4 周数组）
- **逻辑**：根据岗位方向和用户弱项动态调整每周任务文案
  - 第 1 周：岗位理解 + 基础补齐
  - 第 2 周：最小项目实践
  - 第 3 周：工程化与文档整理
  - 第 4 周：简历表达与复盘

#### `src/utils/recommendProject.js`

- **输入**：`target: string`, `abilityResult: object`
- **输出**：`ProjectSuggestion`
- **逻辑**：从 `projectTemplates` 按 `target` 查找，追加 `fitNote`（根据项目展示能力是否偏弱）

#### `src/utils/generateMarkdown.js`

- **输入**：全量状态对象 `{ jdText, jdAnalysis, abilityInput, abilityResult, actionPlan, projectSuggestion }`
- **输出**：`string`（Markdown 格式报告）
- **结构**：7 个章节（目标岗位 → 岗位解读 → 能力画像 → 差距与优先级 → 行动路线 → 项目建议 → 下一步）

#### `src/utils/storage.js`

- **导出**：`loadTreePathState()`, `saveTreePathState(state)`
- **存储键**：`"treepath:v1"`
- **职责**：localStorage 读写封装，带 try-catch 容错

### 5.6 服务层

#### `src/services/treepathAiClient.js`

- **导出**：`analyzeTreePathWithAI(payload)`
- **职责**：前端调用后端 AI API 的客户端
- **端点**：`POST /api/treepath/analyze`（可配 `VITE_TREEPATH_AI_ENDPOINT` 覆盖）
- **开发环境保护**：若未配置端点且处于 DEV 模式，直接抛错提示使用 `npx vercel dev`
- **失败处理**：由 `App.jsx` catch，回退本地规则

#### `src/services/aiClient.placeholder.js`

- **导出**：`analyzeWithAI(payload)`
- **职责**：V1 早期占位文件，现已被 `treepathAiClient.js` 替代
- **行为**：直接抛错，提示当前使用本地规则

### 5.7 AI API 层

#### `api/treepath/analyze.js`

- **平台**：Vercel Serverless Function（Node.js Runtime）
- **方法**：`POST`
- **输入**：`{ jdText, abilityInput }`
- **输出**：符合 `treepathResponseSchema` 的 JSON
- **内部流程**：
  1. 校验 Method 和 Body
  2. 读取 `OPENAI_API_KEY` 环境变量
  3. 调用 `openai.responses.create()`
  4. System Prompt 注入 `treepathSystemPrompt`
  5. User Message 注入 `jdText + abilityInput + treepathKnowledge`
  6. 启用 `json_schema` Structured Outputs（strict: true）
  7. 解析 `output_text` 并返回

---

## 6. 关键类与函数详解

### 6.1 函数签名总览

```typescript
// src/utils/analyzeJD.js
function analyzeJD(jdText: string): JDAnalysisResult

// src/utils/diagnoseAbility.js
function diagnoseAbility(input: AbilityInput): AbilityResult

// src/utils/generatePlan.js
function generatePlan(
  jdAnalysis: JDAnalysisResult,
  abilityResult: AbilityResult,
  abilityInput: AbilityInput
): ActionPlan[]

// src/utils/recommendProject.js
function recommendProject(
  target: string,
  abilityResult: AbilityResult
): ProjectSuggestion

// src/utils/generateMarkdown.js
function generateMarkdown(params: ReportParams): string

// src/utils/storage.js
function loadTreePathState(): object
function saveTreePathState(state: object): void

// src/services/treepathAiClient.js
async function analyzeTreePathWithAI(payload: {
  jdText: string;
  abilityInput: AbilityInput;
}): Promise<AIResponse>
```

### 6.2 类型定义（推导）

```typescript
interface JDAnalysisResult {
  roleId: "embedded" | "cpp" | "ros" | "aiot" | "unsure";
  roleName: string;
  matchedKeywords: string[];
  realWork: string[];
  coreSkills: string[];
  mustImprove: string[];
  bonusSkills: string[];
  friendlyLevel: string;
}

interface AbilityInput {
  target: string;
  cpp: number;       // 0-3
  mcu: number;       // 0-3
  linux: number;     // 0-3
  ros: number;       // 0-3
  algorithm: number; // 0-3
  project: number;   // 0-3
  examStatus: string;
}

interface AbilityResult {
  averageScore: number;     // 0-3
  strengths: string[];
  weaknesses: string[];
  priorities: string[];
  risk: string;
  strategy: string;
  readableLevels: Record<string, string>;
}

interface ActionPlan {
  week: number;      // 1-4
  theme: string;
  goal: string;
  tasks: string[];
  check: string[];
  output: string[];
}

interface ProjectSuggestion {
  name: string;
  reason: string;
  techStack: string[];
  steps: string[];
  resumeExpression: string;
  fitNote: string;
}

interface AIResponse {
  jdAnalysis: JDAnalysisResult;
  abilityResult: AbilityResult;
  actionPlan: ActionPlan[];
  projectSuggestion: ProjectSuggestion;
}
```

### 6.3 App.jsx 核心调度逻辑详解

```
用户点击"开始分析"
    ↓
handleAnalyzeJD(jdText)
    ├── mode === "ai" ?
    │      └── handleGenerateRoute() → 全链路 AI 分析
    │           └── analyzeTreePathWithAI() → /api/treepath/analyze
    │                ├── 成功 → 设置全部状态
    │                └── 失败 → setAiError + 回退本地规则
    └── mode === "local" ?
           └── analyzeJD() → 仅设置 jdAnalysis
                └── 若已有 abilityResult，级联更新后续结果

用户点击"生成诊断与行动路线"
    ↓
handleGenerateRoute(abilityInput, jdText)
    ├── mode === "ai" ?
    │      └── analyzeTreePathWithAI() → 同上
    └── mode === "local" ?
           ├── analyzeJD() → jdAnalysis
           ├── diagnoseAbility() → abilityResult
           ├── generatePlan() → actionPlan
           └── recommendProject() → projectSuggestion
```

---

## 7. 数据流

### 7.1 本地规则模式数据流

```
┌──────────────┐     ┌──────────────┐     ┌─────────────────┐
│  User Input  │────→│   App.jsx    │────→│   analyzeJD()   │
│  (JD Text)   │     │  (State Hub) │     │  (roleTemplates)│
└──────────────┘     └──────────────┘     └─────────────────┘
                                                    │
                       ┌────────────────────────────┘
                       ↓
              ┌─────────────────┐
              │  JDAnalysisResult │
              └─────────────────┘
                       │
     ┌─────────────────┼─────────────────┐
     ↓                 ↓                 ↓
┌──────────┐   ┌──────────────┐   ┌─────────────┐
│AbilityForm│   │diagnoseAbility│   │ generatePlan │
│(用户补充) │   │(skillMatrix)  │   │(动态文案)    │
└────┬─────┘   └──────┬───────┘   └──────┬──────┘
     │                │                  │
     └────────────────┼──────────────────┘
                      ↓
            ┌─────────────────┐
            │ AbilityResult    │
            │ ActionPlan[]     │
            └─────────────────┘
                      │
                      ↓
            ┌─────────────────┐
            │recommendProject()│
            │(projectTemplates)│
            └─────────────────┘
                      │
                      ↓
            ┌─────────────────┐
            │ProjectSuggestion │
            └─────────────────┘
                      │
                      ↓
            ┌─────────────────┐
            │generateMarkdown() │
            └─────────────────┘
                      │
                      ↓
            ┌─────────────────┐
            │ Markdown String  │
            └─────────────────┘
```

### 7.2 AI API 模式数据流

```
┌──────────────┐     ┌──────────────┐     ┌────────────────────────┐
│  User Input  │────→│   App.jsx    │────→│treepathAiClient.js     │
│ (JD + Ability)│     │              │     │ POST /api/treepath/analyze│
└──────────────┘     └──────────────┘     └────────────────────────┘
                                                    │
                       ┌────────────────────────────┘
                       ↓
            ┌────────────────────────┐
            │ api/treepath/analyze.js │
            │  (Vercel Serverless)    │
            └────────────────────────┘
                       │
                       ↓
            ┌────────────────────────┐
            │ OpenAI Responses API    │
            │ + treepathSystemPrompt  │
            │ + treepathKnowledge     │
            │ + json_schema (strict)  │
            └────────────────────────┘
                       │
                       ↓
            ┌────────────────────────┐
            │ AIResponse JSON         │
            │ (完整结构化结果)          │
            └────────────────────────┘
                       │
                       ↓
            ┌────────────────────────┐
            │ App.jsx 直接设置全部状态 │
            │ (jdAnalysis/ability/     │
            │  actionPlan/project)     │
            └────────────────────────┘
```

### 7.3 状态持久化数据流

```
App.jsx 任意状态变更
    ↓
useEffect 触发
    ↓
saveTreePathState({ jdText, jdAnalysis, abilityInput, ... })
    ↓
localStorage.setItem("treepath:v1", JSON.stringify(state))

页面刷新
    ↓
loadTreePathState()
    ↓
localStorage.getItem("treepath:v1")
    ↓
JSON.parse() → 恢复全部状态
```

---

## 8. 依赖关系

### 8.1 模块依赖图

```
main.jsx
 └── App.jsx
      ├── Header
      ├── HeroSection
      ├── StepGuide
      ├── JDAnalyzer ←── sampleJD
      ├── AbilityForm ←── skillMatrix, defaultAbilityInput
      ├── AbilityResult ←── skillMatrix
      ├── ActionPlan
      ├── ProjectSuggestion
      ├── ReportPreview ←── generateMarkdown
      ├── Footer
      ├── analyzeJD ←── roleTemplates
      ├── diagnoseAbility ←── skillMatrix
      ├── generatePlan
      ├── recommendProject ←── projectTemplates
      ├── generateMarkdown ←── skillMatrix
      ├── storage
      └── treepathAiClient

api/treepath/analyze.js
 ├── openai (npm)
 ├── treepathSkill.js
 └── treepathSchema.js
```

### 8.2 npm 依赖关系

```
treepath
├── react
│   └── react-dom
├── @vitejs/plugin-react
│   └── react, react-dom
├── @tailwindcss/vite
│   └── tailwindcss
├── lucide-react
├── openai
├── vite
├── eslint
│   ├── @eslint/js
│   ├── eslint-plugin-react-hooks
│   └── eslint-plugin-react-refresh
└── globals
```

### 8.3 零运行时依赖原则

TreePath V1 的运行时不依赖任何外部 API（本地规则模式下）：
- 无需后端服务器
- 无需数据库
- 无需 API Key
- 纯静态文件即可运行

---

## 9. 项目运行方式

### 9.1 本地开发（本地规则模式）

```bash
cd /Users/mac/Documents/myOffice/traeSOLO/TreePath/treepath
npm install
npm run dev
# 访问 http://127.0.0.1:5173/
```

### 9.2 本地开发（AI API 模式）

```bash
# 1. 配置环境变量
cp .env.example .env.local
# 编辑 .env.local，填入 OPENAI_API_KEY 和 OPENAI_MODEL

# 2. 使用 Vercel dev 同时启动前端 + API
npx vercel dev
# 访问 Vercel dev 输出的地址（通常 http://localhost:3000）
```

### 9.3 生产构建

```bash
npm run build
# 输出到 dist/ 目录
```

### 9.4 代码检查

```bash
npm run lint
```

### 9.5 运行方式对比

| 启动命令 | 本地规则 | AI API | 适用场景 |
|----------|---------|--------|---------|
| `npm run dev` | 可用 | 默认不可用 | 纯前端开发、Demo 演示 |
| `npx vercel dev` | 可用 | 可用 | 全栈开发、AI 功能调试 |
| 自定义后端 + `VITE_TREEPATH_AI_ENDPOINT` | 可用 | 可用 | 自有后端部署 |

---

## 10. 配置说明

### 10.1 `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- 仅注册 React 插件和 Tailwind CSS v4 Vite 插件
- 无自定义代理、别名或构建优化配置

### 10.2 `tailwind.config.js`

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

- Tailwind CSS v3 兼容模式配置（v4 已内建大部分功能）
- 无自定义主题扩展

### 10.3 `index.css` 关键自定义类

| 类名 | 作用 |
|------|------|
| `.panel` | 卡片容器：圆角 + 半透明背景 + 毛玻璃 + 阴影 |
| `.section-title` | 区块标题：响应式字号 + 紧凑行高 |
| `.soft-grid` | Hero 区域背景网格纹理 |
| `.route-line` | 渐变色进度条（绿 → 黄） |
| `.focus-ring` | 焦点环：无默认 outline，focus-visible 时显示绿色阴影 |

### 10.4 环境变量

| 变量名 | 位置 | 说明 |
|--------|------|------|
| `OPENAI_API_KEY` | `.env.local` / Vercel 平台 | OpenAI API 密钥（仅后端使用） |
| `OPENAI_MODEL` | `.env.local` / Vercel 平台 | 模型名称，默认 `gpt-5-mini` |
| `VITE_TREEPATH_AI_ENDPOINT` | `.env.local` | 前端自定义后端地址 |

---

## 11. 扩展指南

### 11.1 增加新的岗位方向

1. 编辑 `src/data/roleTemplates.js`
2. 新增方向对象（参照已有结构）
3. 编辑 `src/data/skillMatrix.js`，确认 `targetOptions` 包含新方向
4. 编辑 `src/data/projectTemplates.js`，为新方向添加项目模板
5. 编辑 `src/data/treepathSkill.js`，在 `directions` 中补充方向知识

### 11.2 接入其他 AI 后端

1. 替换 `api/treepath/analyze.js` 中的 OpenAI 调用逻辑
2. 或保持后端不变，修改 `src/services/treepathAiClient.js` 的请求目标
3. 确保后端返回严格符合 `treepathResponseSchema` 的 JSON

### 11.3 支持更多周期路线

1. 修改 `src/utils/generatePlan.js`，根据参数生成 2/4/8/12 周计划
2. 在 `ActionPlan.jsx` 中添加周期切换交互
3. 更新 `treepathSchema.js` 中 `actionPlan` 的约束（如有需要）

### 11.4 添加新的能力维度

1. 编辑 `src/data/skillMatrix.js`，新增维度键和等级定义
2. 编辑 `src/data/defaultAbilityInput.js`，添加默认值
3. 编辑 `src/utils/diagnoseAbility.js`，在 `labels` 中补充维度名称
4. 编辑 `src/data/treepathSchema.js`，在 `readableLevels` 中添加新字段

### 11.5 部署到生产环境

**纯前端（本地规则）**：
```bash
npm run build
# 将 dist/ 部署到任意静态托管：Vercel / Netlify / GitHub Pages / Cloudflare Pages
```

**含 AI API**：
1. 将项目推送到 GitHub
2. 在 Vercel 导入项目
3. 在 Vercel 项目设置中配置环境变量 `OPENAI_API_KEY` 和 `OPENAI_MODEL`
4. 自动部署

---

## 12. 文件索引速查

### 12.1 按功能索引

| 功能 | 相关文件 |
|------|---------|
| JD 分析 | `src/utils/analyzeJD.js`, `src/data/roleTemplates.js` |
| 能力诊断 | `src/utils/diagnoseAbility.js`, `src/data/skillMatrix.js`, `src/components/AbilityForm.jsx`, `src/components/AbilityResult.jsx` |
| 行动路线 | `src/utils/generatePlan.js`, `src/components/ActionPlan.jsx` |
| 项目推荐 | `src/utils/recommendProject.js`, `src/data/projectTemplates.js`, `src/components/ProjectSuggestion.jsx` |
| 报告导出 | `src/utils/generateMarkdown.js`, `src/components/ReportPreview.jsx` |
| AI 分析 | `src/services/treepathAiClient.js`, `api/treepath/analyze.js`, `src/data/treepathSkill.js`, `src/data/treepathSchema.js` |
| 状态持久化 | `src/utils/storage.js` |
| 全局样式 | `src/index.css`, `tailwind.config.js` |
| 参赛文案 | `docs/competition_post_draft.md` |

### 12.2 按修改频率索引

| 修改场景 | 优先修改的文件 |
|----------|---------------|
| 改岗位关键词 | `src/data/roleTemplates.js` |
| 改能力选项文案 | `src/data/skillMatrix.js` |
| 改推荐项目 | `src/data/projectTemplates.js` |
| 改 4 周计划内容 | `src/utils/generatePlan.js` |
| 改 Markdown 格式 | `src/utils/generateMarkdown.js` |
| 改 AI 提示词 | `src/data/treepathSkill.js` |
| 改 AI 输出结构 | `src/data/treepathSchema.js` |
| 改页面布局/样式 | `src/index.css`, 对应组件 |
| 改示例 JD | `src/data/sampleJD.js` |

---

> 本文档由 TreePath 代码库自动生成与维护。如有架构变更，请同步更新本 Wiki。
