import { AlertCircle, CheckCircle2, Lightbulb, Radar } from "lucide-react";
import { skillMatrix } from "../data/skillMatrix";

export default function AbilityResult({ result, abilityInput }) {
  const chartData = Object.entries(skillMatrix).map(([key, item]) => ({
    name: item.label.replace(" / ", "/").replace("STM32 / ESP32 / ", ""),
    score: Number(abilityInput[key] || 0),
  }));

  return (
    <section className="panel p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="section-title">能力画像结果</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">这里关注优先级，不做绝对评价。</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#fff2d6] text-amber-600">
          <Radar size={20} />
        </span>
      </div>

      {result ? (
        <div className="mt-6 grid gap-5">
          <div className="rounded-lg border border-slate-100 bg-white p-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm font-black text-slate-900">平均能力分</p>
                <p className="mt-2 text-4xl font-black text-[#173f35]">{result.averageScore}</p>
              </div>
              <p className="text-sm font-bold text-slate-400">/ 3</p>
            </div>
            <div className="mt-5 grid gap-3">
              {chartData.map((item) => (
                <div key={item.name}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-xs font-bold text-slate-500">
                    <span className="truncate">{item.name}</span>
                    <span>{item.score} / 3</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100">
                    <div className="h-2.5 rounded-full bg-[#1d8f74]" style={{ width: `${(item.score / 3) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <InfoList icon={CheckCircle2} title="当前优势" items={result.strengths} tone="green" />
          <InfoList icon={AlertCircle} title="当前短板" items={result.weaknesses} tone="amber" />
          <InfoList icon={Lightbulb} title="优先补齐项" items={result.priorities} tone="blue" numbered />
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
            <p className="text-sm font-black text-slate-900">建议策略</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{result.strategy}</p>
            <p className="mt-3 rounded-lg bg-white p-3 text-sm font-semibold leading-6 text-amber-700">{result.risk}</p>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-500">
          完成能力诊断后，会生成优势、短板、优先级和建议策略。
        </div>
      )}
    </section>
  );
}

function InfoList({ icon: Icon, title, items, tone, numbered }) {
  const tones = {
    green: "bg-[#e6f4ee] text-[#176f5c]",
    amber: "bg-[#fff2d6] text-amber-700",
    blue: "bg-sky-50 text-sky-700",
  };
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-4">
      <p className="flex items-center gap-2 text-sm font-black text-slate-900">
        <span className={`grid size-7 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon size={15} />
        </span>
        {title}
      </p>
      <ol className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
        {items.map((item, index) => (
          <li key={item} className="flex gap-2">
            <span className="font-bold text-[#1d8f74]">{numbered ? `${index + 1}.` : "-"}</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
