import { Eraser, Play, Wand2 } from "lucide-react";
import { sampleJD } from "../data/sampleJD";

export default function JDAnalyzer({
  jdText,
  setJdText,
  jdAnalysis,
  onAnalyze,
  analysisMode,
  setAnalysisMode,
  isGenerating,
  aiError,
}) {
  function useSample() {
    setJdText(sampleJD);
    onAnalyze(sampleJD);
  }

  return (
    <section id="jd" className="panel scroll-mt-24 overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="border-b border-slate-100 p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="section-title">JD 解读器</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">粘贴目标岗位描述，先把招聘语言翻译成真实工作内容。</p>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#e6f4ee] text-[#176f5c]">
              <Wand2 size={20} />
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 rounded-lg border border-slate-200 bg-white p-1 text-sm font-bold">
            {[
              ["local", "本地规则"],
              ["ai", "AI API"],
            ].map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => setAnalysisMode(mode)}
                className={`focus-ring rounded-md px-3 py-2 transition ${
                  analysisMode === mode ? "bg-[#173f35] text-white" : "text-slate-500 hover:text-[#176f5c]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {analysisMode === "ai" ? (
            <p className="mt-3 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold leading-5 text-sky-700">
              AI API 模式会调用你自己的后端 `/api/treepath/analyze`。没有配置 OPENAI_API_KEY 时会自动回退本地规则。
            </p>
          ) : null}
          {aiError ? (
            <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-700">{aiError}</p>
          ) : null}
          <textarea
            value={jdText}
            onChange={(event) => setJdText(event.target.value)}
            className="focus-ring mt-6 min-h-64 w-full resize-y rounded-lg border border-slate-200 bg-white p-4 text-sm leading-7 text-slate-800 shadow-inner shadow-slate-900/[0.02] placeholder:text-slate-400"
            placeholder="粘贴岗位 JD，例如：嵌入式软件工程师，要求熟悉 C/C++、STM32、Linux..."
          />
          <div className="mt-4 flex flex-wrap gap-3">
            <button disabled={isGenerating} onClick={useSample} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-[#b8ead7] hover:text-[#176f5c] disabled:cursor-not-allowed disabled:opacity-50">
              <Wand2 size={16} />
              示例 JD
            </button>
            <button disabled={isGenerating} onClick={() => setJdText("")} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-rose-200 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50">
              <Eraser size={16} />
              清空
            </button>
            <button disabled={isGenerating} onClick={() => onAnalyze()} className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#1d8f74] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#176f5c] disabled:cursor-not-allowed disabled:opacity-70">
              <Play size={16} />
              {isGenerating ? "智能分析中" : "开始分析"}
            </button>
          </div>
        </div>

        <div className="bg-white/66 p-5 sm:p-7">
          <h3 className="text-lg font-black text-slate-950">岗位白话解读</h3>
          {jdAnalysis ? (
            <div className="mt-5 grid gap-4">
              <ResultBlock title="识别出的岗位方向" strong={jdAnalysis.roleName} note={`应届友好度：${jdAnalysis.friendlyLevel}`} />
              <ListBlock title="这个岗位真实在做什么" items={jdAnalysis.realWork} />
              <ListBlock title="核心技能关键词" items={jdAnalysis.coreSkills} chips />
              <ListBlock title="应届生优先补" items={jdAnalysis.mustImprove} numbered />
              <ListBlock title="加分项" items={jdAnalysis.bonusSkills} chips subtle />
            </div>
          ) : (
            <div className="mt-5 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-500">
              分析结果会显示岗位方向、真实工作内容、核心技能、加分项和应届友好度。
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ResultBlock({ title, strong, note }) {
  return (
    <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4">
      <p className="text-xs font-bold text-[#176f5c]">{title}</p>
      <p className="mt-2 text-xl font-black text-[#173f35]">{strong}</p>
      <p className="mt-1 text-sm font-semibold text-[#176f5c]">{note}</p>
    </div>
  );
}

function ListBlock({ title, items, chips, numbered, subtle }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-4">
      <p className="text-sm font-black text-slate-900">{title}</p>
      {chips ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {items.map((item) => (
            <span key={item} className={`rounded-lg px-3 py-1.5 text-xs font-bold ${subtle ? "bg-slate-100 text-slate-600" : "bg-[#e6f4ee] text-[#176f5c]"}`}>
              {item}
            </span>
          ))}
        </div>
      ) : (
        <ol className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
          {items.map((item, index) => (
            <li key={item} className="flex gap-2">
              <span className="font-bold text-[#1d8f74]">{numbered ? `${index + 1}.` : "-"}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
