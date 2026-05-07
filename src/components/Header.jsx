import { ArrowRight, Sprout } from "lucide-react";

export default function Header() {
  const nav = [
    ["首页", "hero"],
    ["JD 解读", "jd"],
    ["能力诊断", "ability"],
    ["行动路线", "plan"],
    ["报告导出", "report"],
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/5 bg-[#f6f8f5]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2 font-bold tracking-[0] text-slate-950">
          <span className="grid size-9 place-items-center rounded-lg bg-[#173f35] text-white">
            <Sprout size={19} />
          </span>
          TreePath
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          {nav.map(([label, id]) => (
            <a key={id} className="transition hover:text-[#176f5c]" href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#jd"
          className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#173f35] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f3028]"
        >
          开始生成路线
          <ArrowRight size={16} />
        </a>
      </div>
    </header>
  );
}
