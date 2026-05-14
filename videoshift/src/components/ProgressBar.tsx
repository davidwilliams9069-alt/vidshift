interface Props {
  progress: number;
  log: string;
}

export default function ProgressBar({ progress, log }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-indigo-400 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="text-slate-300 font-medium">Processing…</span>
        </div>
        <span className="font-mono text-indigo-400 text-xs">{progress}%</span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-600 to-violet-500 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${Math.max(progress, 3)}%` }}
        />
      </div>
      {log && (
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg px-3 py-2">
          <p className="text-xs font-mono text-slate-500 truncate">{log}</p>
        </div>
      )}
    </div>
  );
}
