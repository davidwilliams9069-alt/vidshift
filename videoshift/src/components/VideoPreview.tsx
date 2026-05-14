import { useEffect, useRef } from "react";

interface Props {
  src: string | null;
  label: string;
  badge?: string;
}

export default function VideoPreview({ src, label, badge }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && src) videoRef.current.load();
  }, [src]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className={`inline-flex h-2 w-2 rounded-full flex-shrink-0 ${src ? "bg-emerald-400" : "bg-slate-600"}`} />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</span>
        {badge && <span className="ml-auto text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">{badge}</span>}
      </div>
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
        {src ? (
          <video ref={videoRef} controls className="w-full h-full object-contain" src={src} />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-600">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
            </svg>
            <span className="text-sm">No video</span>
          </div>
        )}
      </div>
    </div>
  );
}
