import { ClipboardList, FileDown, ListChecks, Search, Target } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "粘贴岗位 JD" },
  { icon: Target, title: "选择目标方向" },
  { icon: Search, title: "填写当前能力" },
  { icon: ListChecks, title: "生成行动路线" },
  { icon: FileDown, title: "导出成长报告" },
];

export default function StepGuide() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="section-title">从模糊岗位到清晰下一步</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            TreePath 把长期目标拆成短周期闭环，默认 4 周路线用于执行与复盘，不夸大短期效果。
          </p>
        </div>
        <div className="h-1.5 w-full max-w-xs rounded-full route-line" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="panel p-4">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-lg bg-[#e6f4ee] text-[#176f5c]">
                  <Icon size={19} />
                </span>
                <span className="text-xs font-black text-slate-300">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-base font-bold text-slate-900">{step.title}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}
