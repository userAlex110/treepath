import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";

export default function ReportPreview({ markdown, canExport }) {
  const [copied, setCopied] = useState(false);

  async function copyMarkdown() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  function downloadMarkdown() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "treepath-report.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section id="report" className="panel scroll-mt-24 overflow-hidden">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h2 className="section-title">Markdown 报告导出</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">生成一份可以放进学习记录、Notion、GitHub README 的成长路线报告。</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            disabled={!canExport}
            onClick={copyMarkdown}
            className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-[#b8ead7] hover:text-[#176f5c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "已复制" : "复制 Markdown"}
          </button>
          <button
            disabled={!canExport}
            onClick={downloadMarkdown}
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-[#173f35] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#0f3028] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={16} />
            下载 Markdown 文件
          </button>
        </div>
      </div>
      <pre className="max-h-[520px] overflow-auto bg-[#0f172a] p-5 text-xs leading-6 text-slate-100 sm:p-7">
        <code>{markdown}</code>
      </pre>
    </section>
  );
}
