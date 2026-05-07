# TreePath AI API 接入说明

TreePath 现在支持两种模式：

- 本地规则：不需要 API Key，适合演示和离线运行。
- AI API：前端调用自己的后端接口，后端调用 OpenAI Responses API，返回结构化 JSON。

## 为什么不能前端直连 OpenAI

浏览器前端的代码会被用户看到。如果把 `OPENAI_API_KEY` 放进 React/Vite 前端，它会暴露。

正确结构是：

```text
React 前端
↓
自己的后端接口 /api/treepath/analyze
↓
OpenAI API
↓
结构化 JSON
↓
React 渲染
```

## 已新增的关键文件

```text
api/treepath/analyze.js
src/services/treepathAiClient.js
src/data/treepathSkill.js
src/data/treepathSchema.js
.env.example
```

### `api/treepath/analyze.js`

这是后端 API。它会：

1. 接收 `jdText` 和 `abilityInput`
2. 读取 TreePath Skill prompt 和知识
3. 调用 OpenAI Responses API
4. 使用 JSON Schema 约束输出
5. 返回前端可直接渲染的数据

### `src/services/treepathAiClient.js`

这是前端调用后端的客户端封装。它默认请求：

```text
/api/treepath/analyze
```

也可以通过环境变量覆盖：

```text
VITE_TREEPATH_AI_ENDPOINT=https://your-domain.com/api/treepath/analyze
```

### `src/data/treepathSkill.js`

这是项目内的 TreePath Skill 核心提示词和知识摘要。

### `src/data/treepathSchema.js`

这是 AI 输出必须遵守的 JSON Schema。

## 本地配置

复制环境变量示例：

```bash
cp .env.example .env.local
```

填写：

```bash
OPENAI_API_KEY=sk-your-server-side-key
OPENAI_MODEL=gpt-5-mini
```

注意：普通 `npm run dev` 只启动 Vite 前端，不会自动运行 `api/treepath/analyze.js` 这种 Serverless API。

如果你用 Vercel，可以用：

```bash
npx vercel dev
```

这样前端和 `/api/treepath/analyze` 会一起跑。

如果你不用 Vercel，而是自己写 Node/Express、Cloudflare Worker 或其他后端，可以在 `.env.local` 里配置：

```bash
VITE_TREEPATH_AI_ENDPOINT=https://your-domain.com/api/treepath/analyze
```

这样前端会请求你指定的后端地址。

## 本地运行方式对比

| 启动方式 | 本地规则 | AI API | 说明 |
| --- | --- | --- | --- |
| `npm run dev` | 可用 | 默认不可用 | 只启动 Vite 前端 |
| `npx vercel dev` | 可用 | 可用 | 同时运行前端和 `/api` |
| 自己的后端地址 | 可用 | 可用 | 需要配置 `VITE_TREEPATH_AI_ENDPOINT` |

## 部署配置

在 Vercel 项目环境变量里配置：

```text
OPENAI_API_KEY
OPENAI_MODEL
```

前端不需要知道 `OPENAI_API_KEY`。

## 前端如何使用

页面的 JD 解读器里新增了模式切换：

```text
本地规则 / AI API
```

选择“AI API”后：

- 如果后端 API 和 `OPENAI_API_KEY` 配好了，会使用真实 AI 分析。
- 如果没有配好，会显示错误提示，并自动回退到本地规则库。

开发环境下，如果没有配置 `VITE_TREEPATH_AI_ENDPOINT`，前端不会发起无效 `/api` 请求，而是直接提示需要 `npx vercel dev` 或后端地址。

## 为什么要 Structured Outputs

TreePath 前端需要稳定字段，例如：

- `jdAnalysis.roleName`
- `abilityResult.priorities`
- `actionPlan`
- `projectSuggestion`

如果只让 AI 返回自然语言，前端很难稳定解析。因此后端使用 JSON Schema 约束模型输出。

## TreePath Skill 在哪里

TreePath 的 Skill 能力包分布在两处：

```text
skill/
src/data/treepathSkill.js
src/data/treepathSchema.js
```

其中：

- `skill/SKILL.md`：面向人阅读的能力定义
- `skill/io_schema.md`：输入输出协议
- `skill/prompt.md`：基础提示词
- `skill/knowledge/`：方向知识
- `src/data/treepathSkill.js`：后端 API 实际使用的系统提示词和知识摘要
- `src/data/treepathSchema.js`：AI 必须遵守的结构化输出 Schema

后续如果要提升智能分析质量，优先增强这些文件。

## 后续可继续增强

- 增加流式生成状态
- 增加 AI 结果缓存
- 增加用户自定义周期：2 周 / 8 周 / 12 周
- 增加更多岗位知识库
- 把 `skill/knowledge` 的 Markdown 内容自动注入 prompt
- 增加 API 日志与失败重试
