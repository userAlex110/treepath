export default function Footer() {
  return (
    <footer className="border-t border-slate-900/5 bg-white/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-semibold text-slate-700">TreePath V1</p>
        <p>本版本使用本地规则库模拟分析过程，为未来 AI API 接入预留结构。</p>
      </div>
    </footer>
  );
}
