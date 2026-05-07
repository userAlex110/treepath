# TreePath 使用与学习文档

这份文档不是开发说明书，而是给你自己使用和学习 TreePath 项目的指南。你可以把它当成“我怎么体验这个 Demo、我怎么读懂这个项目、我以后怎么改”的路线图。

## 1. TreePath 是什么

TreePath 是一个面向工科本科生的求职与学习路线导航 Web Demo。

它解决的问题是：

- 看不懂岗位 JD 背后的真实工作内容
- 不知道 C/C++、STM32、Linux、ROS 等技能怎么排优先级
- 不知道当前能力和目标岗位之间差在哪里
- 想要一个短周期、能执行、能复盘的学习路线
- 想把学习结果整理成项目作品集和 Markdown 报告

当前版本支持两种分析方式：

- 本地规则：不用 API Key，适合演示、离线运行和理解项目逻辑。
- AI API：通过自己的后端接口调用 OpenAI API，返回结构化 JSON，适合真实智能分析。

页面里可以在“JD 解读器”区域切换“本地规则 / AI API”。

## 2. 如何运行项目

进入项目目录：

```bash
cd /Users/mac/Documents/myOffice/traeSOLO/TreePath/treepath
```

安装依赖：

```bash
npm install
```

启动本地开发服务：

```bash
npm run dev
```

打开浏览器访问：

```text
http://127.0.0.1:5173/
```

如果要检查项目能不能正式构建：

```bash
npm run build
```

如果要检查代码规范：

```bash
npm run lint
```

### 运行真实 AI API 模式

普通 `npm run dev` 只会启动 Vite 前端，不会启动 `api/treepath/analyze.js` 这种后端 API。因此它适合看界面和本地规则模式。

如果你想使用真实 AI 分析，需要：

1. 配置服务端环境变量
2. 使用能运行 `/api` 的开发服务
3. 在页面里切换到“AI API”

先复制环境变量文件：

```bash
cp .env.example .env.local
```

然后在 `.env.local` 中填写：

```bash
OPENAI_API_KEY=你的服务端 OpenAI API Key
OPENAI_MODEL=gpt-5-mini
```

再用 Vercel 本地开发服务启动：

```bash
npx vercel dev
```

打开 Vercel dev 输出的本地地址，通常类似：

```text
http://localhost:3000
```

进入页面后，在“JD 解读器”里选择：

```text
AI API
```

再点击“示例 JD”或“开始分析”，这时会走真实 AI 分析。

注意：不要把 `OPENAI_API_KEY` 写进前端代码，也不要把它提交到公开仓库。

## 3. 如何使用 TreePath

### 第一步：打开首页

首页会告诉你 TreePath 的用途：

```text
看懂岗位 JD，诊断能力差距，生成短周期行动路线。
```

你可以点击“开始体验”或直接滚动到 JD 解读区域。

### 第二步：填写或载入 JD

在“JD 解读器”里，你可以：

- 切换“本地规则 / AI API”
- 粘贴自己的岗位 JD
- 点击“示例 JD”
- 点击“清空”
- 点击“开始分析”

示例 JD 是嵌入式软件工程师方向：

```text
岗位：嵌入式软件工程师
要求熟悉 C/C++，了解 STM32，熟悉 Linux 基础，了解 UART、I2C、SPI 等通信协议，有 RTOS 或 ROS 经验优先。
```

点击分析后，系统会输出：

- 岗位方向
- 真实工作内容
- 核心技能关键词
- 应届生优先补的能力
- 加分项
- 应届友好度

两种模式的区别：

```text
本地规则：根据关键词和模板生成结果，稳定但不够智能。
AI API：根据 JD 语义、能力状态和 TreePath Skill 生成结构化结果，更接近真实分析。
```

### 第三步：填写能力诊断

在“能力诊断”区域，你需要选择：

- 目标方向
- C/C++ 基础
- STM32 / ESP32 / 单片机
- Linux 基础
- ROS / 机器人基础
- 算法与数据结构
- 项目经历
- 考研状态

每个能力都是 0 到 3 分，不需要过度纠结：

```text
0：几乎没有接触
1：知道一点或跑过例程
2：能做基础练习或小实验
3：做过比较完整的项目
```

TreePath 的语气是低焦虑的。它不是要批评你，而是帮你找到“现在最值得先补什么”。

### 第四步：生成诊断与行动路线

点击“生成诊断与行动路线”后，系统会生成：

- 当前优势
- 当前短板
- 优先补齐项
- 风险提醒
- 建议策略
- 4 周行动路线
- 项目作品集建议

4 周路线不是承诺 4 周掌握复杂技能，而是一个最小执行闭环：

```text
第 1 周：岗位理解与基础补齐
第 2 周：最小项目实践
第 3 周：工程化与文档整理
第 4 周：简历表达与复盘
```

### 第五步：查看项目作品集建议

系统会根据目标方向推荐一个适合本科生的小项目，例如：

- 嵌入式软件：FlowDesk Mini 专注学习记录器
- C++ 软件开发：C++ 学习任务管理器
- ROS / 机器人开发：ROS 小车仿真导航 Demo
- AIoT / 智能硬件：ESP32 环境监测桌面助手
- 暂时不确定：个人学习仪表盘 Web Demo

每个项目会包含：

- 推荐项目名称
- 为什么适合你
- 技术栈
- 实现步骤
- 简历表达方式

### 第六步：导出 Markdown 报告

在“Markdown 报告导出”区域，你可以：

- 预览 Markdown 报告
- 点击“复制 Markdown”
- 点击“下载 Markdown 文件”

下载的文件名是：

```text
treepath-report.md
```

你可以把这份报告放进：

- Notion
- Obsidian
- 飞书文档
- GitHub README
- 学习复盘记录

## 4. 如何学习这个项目的代码

建议按这个顺序阅读，不要一上来就看所有文件。

### 第一步：先看入口

入口文件：

```text
src/main.jsx
src/App.jsx
```

`main.jsx` 负责把 React 应用挂载到页面上。

`App.jsx` 是整个项目的状态中枢，里面维护了这些状态：

- `jdText`
- `jdAnalysis`
- `abilityInput`
- `abilityResult`
- `actionPlan`
- `projectSuggestion`
- `markdownReport`

你可以先理解一件事：

```text
用户输入数据
↓
工具函数生成结果
↓
结果传给组件展示
↓
报告由结果拼成 Markdown
```

### 第二步：看本地规则库

规则库在：

```text
src/data/
```

重要文件：

- `roleTemplates.js`：岗位方向和关键词规则
- `skillMatrix.js`：能力诊断表单配置
- `projectTemplates.js`：项目推荐模板
- `sampleJD.js`：示例 JD
- `defaultAbilityInput.js`：默认能力输入
- `treepathSkill.js`：AI 模式使用的 TreePath Skill prompt 和知识
- `treepathSchema.js`：AI 模式必须输出的 JSON Schema

如果你想增加一个新岗位方向，比如“硬件工程师”，优先改这里。

### 第三步：看工具函数

核心逻辑在：

```text
src/utils/
```

建议阅读顺序：

1. `analyzeJD.js`
2. `diagnoseAbility.js`
3. `generatePlan.js`
4. `recommendProject.js`
5. `generateMarkdown.js`
6. `storage.js`

这些函数都比较独立，方便以后替换成 AI API。

例如 `analyzeJD.js` 的逻辑是：

```text
遍历岗位模板
↓
统计 JD 命中的关键词
↓
选择命中最多的方向
↓
返回岗位解读结果
```

### 第四步：看 AI 接入层

AI 接入相关文件：

```text
api/treepath/analyze.js
src/services/treepathAiClient.js
src/data/treepathSkill.js
src/data/treepathSchema.js
skill/SKILL.md
skill/io_schema.md
```

它们的关系是：

```text
前端选择 AI API
↓
treepathAiClient.js 请求 /api/treepath/analyze
↓
api/treepath/analyze.js 调用 OpenAI Responses API
↓
treepathSkill.js 提供角色、原则和知识
↓
treepathSchema.js 约束输出结构
↓
前端直接渲染 JSON 结果
```

这里最重要的设计点是：AI 不能只返回一段自然语言，而是必须返回稳定 JSON。否则前端不知道怎么渲染岗位方向、能力短板、4 周计划和项目建议。

### 第五步：看组件

页面组件在：

```text
src/components/
```

主要组件：

- `Header.jsx`：顶部导航
- `HeroSection.jsx`：首页首屏
- `StepGuide.jsx`：使用流程
- `JDAnalyzer.jsx`：JD 输入与解读结果
- `AbilityForm.jsx`：能力诊断表单
- `AbilityResult.jsx`：能力画像结果
- `ActionPlan.jsx`：4 周路线
- `ProjectSuggestion.jsx`：项目推荐
- `ReportPreview.jsx`：Markdown 报告
- `Footer.jsx`：页脚

学习组件时可以看两点：

```text
它接收什么 props？
它触发什么事件？
```

例如 `AbilityForm.jsx` 接收：

- `abilityInput`
- `setAbilityInput`
- `onGenerate`

所以它只负责表单 UI，不直接决定诊断逻辑。

### 第六步：看样式

全局样式在：

```text
src/index.css
```

项目主要使用 Tailwind CSS 写样式，同时在 `index.css` 中定义了一些复用类：

- `panel`
- `section-title`
- `muted`
- `soft-grid`
- `route-line`
- `focus-ring`

界面风格关键词是：

```text
简洁、清晰、低焦虑、学生友好、有一点科技感但不花哨
```

## 5. 如何修改项目

### 修改示例 JD

改这个文件：

```text
src/data/sampleJD.js
```

### 增加岗位关键词

改这个文件：

```text
src/data/roleTemplates.js
```

比如想让“FreeRTOS”也识别为嵌入式方向，就把它加到 embedded 的 `keywords` 里。

### 修改能力诊断选项

改这个文件：

```text
src/data/skillMatrix.js
```

这里控制表单里每个能力项的名称和 0-3 等级文案。

### 修改项目推荐

改这个文件：

```text
src/data/projectTemplates.js
```

可以调整：

- 项目名称
- 推荐理由
- 技术栈
- 实现步骤
- 简历表达

### 修改 4 周计划

改这个文件：

```text
src/utils/generatePlan.js
```

如果以后要支持 2 周、8 周、12 周，也可以从这里扩展。

### 修改 Markdown 报告格式

改这个文件：

```text
src/utils/generateMarkdown.js
```

这里决定导出的 Markdown 长什么样。

## 6. 如何理解未来 AI 接入

当前项目已经有 AI API 接入骨架，不再只是占位：

```text
api/treepath/analyze.js
src/services/treepathAiClient.js
src/data/treepathSkill.js
src/data/treepathSchema.js
```

现在项目保留两条分析链路：

```text
本地规则链路：
analyzeJD → diagnoseAbility → generatePlan → recommendProject

AI API 链路：
treepathAiClient → /api/treepath/analyze → OpenAI Responses API → JSON Schema 输出
```

这样做的好处是：没有 API Key 时项目仍能稳定展示；有 API Key 和后端环境时可以做真实智能分析。

AI 输出不是一整段随意文本，而是结构化 JSON，例如：

```json
{
  "jdAnalysis": {
    "roleId": "embedded",
    "roleName": "嵌入式软件开发",
    "coreSkills": ["C/C++", "STM32", "Linux"]
  },
  "abilityResult": {
    "priorities": ["项目实践", "Linux", "通信接口"]
  },
  "actionPlan": [],
  "projectSuggestion": {}
}
```

这个结构由 `src/data/treepathSchema.js` 约束。

## 7. TreePath Skill 是什么

TreePath Skill 不是一个单独的 npm 包，而是这个项目沉淀出来的一套“能力定义”：

```text
skill/SKILL.md
skill/io_schema.md
skill/prompt.md
skill/knowledge/
src/data/treepathSkill.js
src/data/treepathSchema.js
```

它包含：

- TreePath 的适用场景
- 输入字段
- 输出字段
- 低焦虑原则
- 岗位方向知识
- 项目推荐边界
- JSON 输出协议

你可以把它理解成：

```text
让 AI 知道自己是谁、该解决什么问题、不能做什么、必须怎么输出。
```

如果后续要让 TreePath 更聪明，优先增强 Skill，而不是只改界面。

## 8. 推荐学习路线

如果你想通过这个项目学习前端开发，可以按下面顺序：

1. 跑起来项目，完整体验一次功能
2. 阅读 `App.jsx`，理解状态如何流动
3. 阅读 `src/data/`，理解本地规则库
4. 阅读 `src/utils/`，理解结果如何生成
5. 阅读 `src/data/treepathSkill.js` 和 `src/data/treepathSchema.js`
6. 阅读 `api/treepath/analyze.js`，理解 AI API 链路
7. 阅读 `src/components/`，理解页面如何拆组件
8. 修改一个岗位模板，观察页面结果变化
9. 修改 Markdown 报告格式，重新导出文件
10. 新增一个项目推荐方向
11. 配置 `.env.local`，用 `npx vercel dev` 跑真实 AI API

## 9. 常见问题

### 为什么普通 npm run dev 下 AI API 不工作？

`npm run dev` 启动的是 Vite 前端服务，不会运行 `api/treepath/analyze.js` 后端函数。要跑 AI API，请使用 `npx vercel dev`，或者把 `VITE_TREEPATH_AI_ENDPOINT` 指向你自己的后端地址。

### 为什么不能把 OpenAI Key 放进前端？

前端代码会被浏览器下载，任何写在前端里的 Key 都可能暴露。正确方式是前端请求自己的后端，后端再调用 OpenAI。

### 没有 API Key 还能用吗？

可以。选择“本地规则”即可完整体验 Demo。

### 为什么默认是 4 周路线？

4 周不是科学固定周期，也不是承诺 4 周掌握复杂技能。它只是一个短周期执行闭环，方便学生开始行动和复盘。

### 页面刷新后数据还在吗？

在同一个浏览器里，最近一次输入和生成结果会保存在 localStorage 中。

### 这个项目可以部署吗？

可以。如果只用本地规则，它是纯前端静态项目。如果要用 AI API，推荐部署到 Vercel 这类支持 Serverless API 的平台，并在平台环境变量里配置 `OPENAI_API_KEY`。

## 10. 你可以继续做的改进

- 增加更多岗位方向：硬件工程师、测试工程师、自动化控制、视觉算法等
- 支持 2 周 / 8 周 / 12 周路线
- 增加报告导出 PDF
- 增加更细的能力雷达图
- 增强 TreePath Skill 知识库
- 增加 AI 结果缓存
- 增加流式生成状态
- 增加简历项目表达优化
- 增加部署文档和截图说明

## 11. 一句话总结

TreePath V1 的核心不是“预测你能不能就业”，而是帮你把模糊的岗位、能力和学习任务，变成一个可以开始执行的小闭环。
