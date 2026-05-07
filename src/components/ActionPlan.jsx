import { CalendarDays } from "lucide-react";

export default function ActionPlan({ actionPlan }) {
  return (
    <section id="plan" className="panel scroll-mt-24 p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="section-title">短周期行动路线</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            默认 4 周路线是一个最小执行周期，用来完成“理解、实践、整理、表达”的闭环。
          </p>
        </div>
        <div className="flex gap-2 text-xs font-bold text-slate-400">
          {["2 周", "4 周", "8 周", "12 周"].map((item) => (
            <span key={item} className={`rounded-lg border px-3 py-2 ${item === "4 周" ? "border-[#1d8f74] bg-[#e6f4ee] text-[#176f5c]" : "border-slate-200 bg-white"}`}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {actionPlan.length ? (
        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {actionPlan.map((week) => (
            <article key={week.week} className="rounded-lg border border-slate-100 bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-lg bg-[#173f35] text-sm font-black text-white">W{week.week}</span>
                <CalendarDays size={18} className="text-[#1d8f74]" />
              </div>
              <h3 className="mt-5 min-h-12 text-lg font-black leading-6 text-slate-950">{week.theme}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{week.goal}</p>
              <PlanList title="任务" items={week.tasks} />
              <PlanList title="检查" items={week.check} />
              <PlanList title="产出" items={week.output} />
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-500">
          点击“生成诊断与行动路线”后，这里会出现 4 周行动计划。
        </div>
      )}
    </section>
  );
}

function PlanList({ title, items }) {
  return (
    <div className="mt-4">
      <p className="text-xs font-black text-slate-400">{title}</p>
      <ul className="mt-2 space-y-1.5 text-sm leading-6 text-slate-600">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#1d8f74]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
