import { BriefcaseBusiness } from "lucide-react";

export default function ProjectSuggestion({ project }) {
  return (
    <section className="panel p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="section-title">项目作品集建议</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">推荐一个本科生更容易完成、也方便展示的小项目。</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700">
          <BriefcaseBusiness size={20} />
        </span>
      </div>

      {project ? (
        <div className="mt-6 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg bg-[#173f35] p-5 text-white">
            <p className="text-sm font-semibold text-white/60">推荐项目</p>
            <h3 className="mt-3 text-2xl font-black leading-tight">{project.name}</h3>
            <p className="mt-4 text-sm leading-7 text-white/78">{project.reason}</p>
            <p className="mt-4 rounded-lg bg-white/10 p-3 text-sm font-semibold leading-6 text-white/86">{project.fitNote}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Block title="技术栈" items={project.techStack} chips />
            <Block title="实现步骤" items={project.steps} numbered />
            <div className="rounded-lg border border-slate-100 bg-white p-4 md:col-span-2">
              <p className="text-sm font-black text-slate-900">简历表达方式</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{project.resumeExpression}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-500">
          生成诊断后，会根据目标方向推荐项目作品集题目。
        </div>
      )}
    </section>
  );
}

function Block({ title, items, chips, numbered }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-4">
      <p className="text-sm font-black text-slate-900">{title}</p>
      {chips ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {items.map((item) => (
            <span key={item} className="rounded-lg bg-[#e6f4ee] px-3 py-1.5 text-xs font-bold text-[#176f5c]">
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
