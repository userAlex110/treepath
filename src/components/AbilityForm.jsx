import { Gauge, Send } from "lucide-react";
import { examStatusOptions, skillMatrix, targetOptions } from "../data/skillMatrix";

export default function AbilityForm({ abilityInput, setAbilityInput, onGenerate, isGenerating }) {
  function update(key, value) {
    setAbilityInput({ ...abilityInput, [key]: value });
  }

  return (
    <section id="ability" className="panel scroll-mt-24 p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="section-title">能力诊断</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">选择当前状态即可，不需要把自己评得很严苛。</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#e6f4ee] text-[#176f5c]">
          <Gauge size={20} />
        </span>
      </div>

      <div className="mt-6">
        <label className="text-sm font-black text-slate-900">目标方向</label>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {targetOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => update("target", option.id)}
              className={`focus-ring rounded-lg border px-3 py-2.5 text-left text-sm font-bold transition ${
                abilityInput.target === option.id
                  ? "border-[#1d8f74] bg-[#e6f4ee] text-[#176f5c]"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#b8ead7]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-5">
        {Object.entries(skillMatrix).map(([key, item]) => (
          <div key={key}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label className="text-sm font-black text-slate-900">{item.label}</label>
              <span className="text-xs font-bold text-slate-400">{abilityInput[key]} / 3</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {item.levels.map((level, index) => (
                <button
                  key={level}
                  onClick={() => update(key, index)}
                  className={`focus-ring min-h-12 rounded-lg border px-2 py-2 text-xs font-semibold leading-4 transition ${
                    Number(abilityInput[key]) === index
                      ? "border-[#1d8f74] bg-[#173f35] text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#b8ead7]"
                  }`}
                >
                  {index}：{level}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7">
        <label className="text-sm font-black text-slate-900">考研状态</label>
        <select
          value={abilityInput.examStatus}
          onChange={(event) => update("examStatus", event.target.value)}
          className="focus-ring mt-3 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
        >
          {examStatusOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <button
        disabled={isGenerating}
        onClick={() => onGenerate(abilityInput)}
        className="focus-ring mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1d8f74] px-5 py-3 text-sm font-black text-white transition hover:bg-[#176f5c] disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send size={17} />
        {isGenerating ? "智能生成中" : "生成诊断与行动路线"}
      </button>
    </section>
  );
}
