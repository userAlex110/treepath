import { ArrowRight, BookOpen, FileText, Route, Sparkles } from "lucide-react";

const previewWeeks = ["岗位理解", "最小项目", "工程化文档", "简历复盘"];

export default function HeroSection({ onStart }) {
  return (
    <section id="hero" className="soft-grid relative overflow-hidden">
      <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-20">
        <div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-[0] text-slate-950 sm:text-6xl">
            TreePath
          </h1>
          <p className="mt-4 text-2xl font-semibold leading-tight text-[#173f35] sm:text-3xl">
            面向工科本科生的求职与学习路线导航器
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            看懂岗位 JD，诊断能力差距，生成短周期行动路线。
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={onStart}
              className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#1d8f74] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#176f5c]"
            >
              开始体验
              <ArrowRight size={18} />
            </button>
            <a
              href="#jd"
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:border-[#b8ead7] hover:text-[#176f5c]"
            >
              查看示例
            </a>
          </div>
        </div>

        <div className="panel relative p-4 sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-lg border border-slate-100 bg-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <FileText size={17} className="text-[#1d8f74]" />
                  JD 解读
                </div>
                <span className="text-xs font-semibold text-[#176f5c]">本地规则库</span>
              </div>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                嵌入式软件工程师，要求熟悉 C/C++，了解 STM32，熟悉 Linux 基础，了解 UART、I2C、SPI...
              </div>
              <div className="mt-4 grid gap-2">
                {["岗位方向：嵌入式软件开发", "核心技能：C/C++、STM32、Linux", "应届友好度：中等"].map((item) => (
                  <div key={item} className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-medium text-[#176f5c]">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-lg border border-slate-100 bg-white p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Sparkles size={17} className="text-amber-500" />
                  能力画像
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    ["C/C++", "66%"],
                    ["Linux", "34%"],
                    ["项目展示", "18%"],
                  ].map(([label, width]) => (
                    <div key={label}>
                      <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500">
                        <span>{label}</span>
                        <span>{width}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-2 rounded-full bg-[#1d8f74]" style={{ width }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-slate-100 bg-[#173f35] p-4 text-white">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Route size={17} />
                  4 周行动路线
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {previewWeeks.map((week, index) => (
                    <div key={week} className="rounded-lg bg-white/10 p-2 text-center">
                      <div className="text-xs text-white/60">W{index + 1}</div>
                      <div className="mt-1 text-xs font-semibold leading-4">{week}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-4">
            <BookOpen size={18} className="text-[#1d8f74]" />
            <p className="text-sm font-medium text-slate-700">推荐项目：FlowDesk Mini 专注学习记录器</p>
          </div>
        </div>
      </div>
    </section>
  );
}
