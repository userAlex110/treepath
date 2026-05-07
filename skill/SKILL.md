# TreePath Skill

TreePath Skill 是一个面向工科本科生的求职与学习路线导航能力包。

## 适用场景

- 学生看不懂嵌入式 / C++ / ROS 岗位 JD
- 学生不知道自己当前能力差距
- 学生需要短周期学习路线
- 学生需要项目作品集建议

## 输入

- 岗位 JD
- 目标方向：embedded / cpp / ros / aiot / unsure
- 当前能力水平：C/C++、MCU、Linux、ROS、算法、项目经历，均为 0-3 分
- 考研 / 就业状态

## 输出

- 岗位白话解读
- 能力差距分析
- 短周期行动路线
- 项目建议
- 简历表达建议

## 能力边界

TreePath Skill 不做：

- 不承诺就业结果
- 不替代职业咨询
- 不生成夸大的 4 周速成承诺
- 不把学生评价成“能力差”
- 不要求一次学完所有方向

## 分析流程

1. 读取岗位 JD，识别岗位方向和隐含工作内容。
2. 提取岗位关键词，并区分核心项、优先补齐项、加分项。
3. 读取学生能力输入，判断优势、短板和优先级。
4. 生成默认 4 周短周期行动路线。
5. 推荐一个适合本科生完成的小项目。
6. 输出结构化 JSON，供 Web 前端渲染和 Markdown 报告导出。

## 输出 JSON 结构

必须输出以下顶层字段：

```json
{
  "jdAnalysis": {},
  "abilityResult": {},
  "actionPlan": [],
  "projectSuggestion": {}
}
```

具体结构以项目中的 `src/data/treepathSchema.js` 为准。

## 推荐模型调用方式

推荐使用后端 API 调用 OpenAI Responses API，并开启 Structured Outputs：

```text
前端 React
↓
/api/treepath/analyze
↓
OpenAI Responses API
↓
JSON Schema 结构化输出
↓
前端渲染结果与导出 Markdown
```

不要在浏览器前端直接保存或调用 `OPENAI_API_KEY`。

## 原则

- 不制造焦虑
- 不夸大短期效果
- 面向普通本科学生
- 强调可执行、可复盘、可展示
