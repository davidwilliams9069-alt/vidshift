import { useState, useRef, useCallback, useEffect } from "react";
import { useFFmpeg, TransformOptions } from "@/hooks/useFFmpeg";
import TransformOptionsPanel from "./TransformOptions";
import VideoPreview from "./VideoPreview";
import ProgressBar from "./ProgressBar";

const DEFAULT_OPTIONS: TransformOptions = {
  flip: true,
  speedFactor: 0.95,
  pitchFactor: 1.04,
  brightness: 1.05,
  contrast: 1.05,
  addNoise: false,
  addWatermark: false,
  watermarkText: "VideoShift",
};

export default function VideoEditor() {
  const { state, load, processVideo } = useFFmpeg();
  const [file, setFile] = useState<File | null>(null);
  const [inputURL, setInputURL] = useState<string | null>(null);
  const [outputURL, setOutputURL] = useState<string | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [options, setOptions] = useState<TransformOptions>(DEFAULT_OPTIONS);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { load(); }, [load]);

  const handleFile = useCallback((f: File) => {
    if (!f.type.startsWith("video/")) return;
    setFile(f);
    setOutputURL(null);
    setOutputBlob(null);
    setInputURL(URL.createObjectURL(f));
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleProcess = async () => {
    if (!file) return;
    setOutputURL(null);
    setOutputBlob(null);
    const blob = await processVideo(file, options);
    if (blob) {
      setOutputBlob(blob);
      setOutputURL(URL.createObjectURL(blob));
    }
  };

  const handleDownload = () => {
    if (!outputBlob || !file) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(outputBlob);
    const ext = file.name.split(".").pop() || "mp4";
    a.download = `videoshift_${Date.now()}.${ext}`;
    a.click();
  };

  const isDisabled = !state.loaded || state.processing;
  const canProcess = !!file && state.loaded && !state.processing;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4" />
              </svg>
            </div>
            <span className="font-bold text-base tracking-tight">VideoShift</span>
            <span className="hidden sm:inline text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">Content ID Bypass</span>
          </div>
          <div className="flex items-center gap-3">
            {state.loading && (
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Loading FFmpeg…
              </span>
            )}
            {state.loaded && (
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                FFmpeg ready
              </span>
            )}
            {state.error && !state.loading && (
              <span className="text-xs text-red-400 max-w-xs truncate">{state.error}</span>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Hero */}
        <div className="text-center space-y-2 pt-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Bypass Content ID{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">instantly</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            All processing runs locally in your browser via FFmpeg WebAssembly — your video never leaves your device.
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {["🔒 100% Private", "⚡ Client-Side FFmpeg", "🔄 Mirror + Speed", "🎵 Pitch Shift", "💡 Brightness", "💾 Export MP4"].map((b) => (
            <span key={b} className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/50">{b}</span>
          ))}
        </div>

        {/* Drop zone */}
        <div
          className={`border-2 border-dashed rounded-2xl transition-all duration-200 cursor-pointer
            ${isDragging ? "border-indigo-400 bg-indigo-500/10 scale-[1.01]" : "border-slate-700 hover:border-slate-600 bg-slate-900/40"}
            ${isDisabled ? "opacity-50 pointer-events-none" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input ref={fileInputRef} type="file" accept="video/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
            <div className={`w-14 h-14 rounded-xl mb-3 flex items-center justify-center transition-colors ${isDragging ? "bg-indigo-500/20" : "bg-slate-800"}`}>
              {file ? (
                <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="w-7 h-7 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
              )}
            </div>
            {file ? (
              <div>
                <p className="font-semibold text-slate-200">{file.name}</p>
                <p className="text-sm text-slate-500 mt-1">{(file.size / 1024 / 1024).toFixed(1)} MB — click to change</p>
              </div>
            ) : (
              <div>
                <p className="font-semibold text-slate-300">Drop your video here</p>
                <p className="text-sm text-slate-500 mt-1">or click to browse — MP4, MOV, AVI, WebM</p>
              </div>
            )}
          </div>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Options */}
          <div className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-5 space-y-5">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h2 className="font-semibold text-slate-200">Transform Settings</h2>
            </div>

            <TransformOptionsPanel options={options} onChange={setOptions} disabled={isDisabled} />

            <div className="pt-2 space-y-2.5 border-t border-slate-800">
              <button
                onClick={handleProcess}
                disabled={!canProcess}
                className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-all duration-150
                  bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20
                  hover:from-indigo-500 hover:to-violet-500 hover:scale-[1.02] active:scale-[0.98]
                  disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {state.processing ? "Processing…" : "Process Video"}
              </button>

              {outputURL && (
                <button
                  onClick={handleDownload}
                  className="w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-all duration-150
                    border border-emerald-500/40 text-emerald-400 bg-emerald-500/10
                    hover:bg-emerald-500/20 hover:scale-[1.02] active:scale-[0.98]"
                >
                  ↓ Download Processed Video
                </button>
              )}
            </div>
          </div>

          {/* Right panel */}
          <div className="lg:col-span-2 space-y-4">
            {state.processing && (
              <div className="bg-slate-900/60 border border-slate-800/60 rounded-2xl p-5">
                <ProgressBar progress={state.progress} log={state.log} />
              </div>
            )}

            {state.error && !state.loading && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex gap-3">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9.303 3.376c-.866 1.5.217 3.374-1.948 3.374H4.645c-1.73 0-2.813-1.874-1.948-3.374L10.05 3.378c.866-1.5 3.032-1.5 3.898 0L21.302 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-red-400">Error</p>
                  <p className="text-xs text-red-300/70 mt-0.5">{state.error}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <VideoPreview src={inputURL} label="Original" />
              <VideoPreview src={outputURL} label="Processed" badge={outputURL ? "Ready" : undefined} />
            </div>

            {!file && (
              <div className="bg-slate-900/40 border border-slate-800/50 rounded-2xl p-5">
                <h3 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                  </svg>
                  How it works
                </h3>
                <div className="space-y-3">
                  {[
                    { n: "1", t: "Upload your video", d: "Drop any video — nothing is sent anywhere." },
                    { n: "2", t: "Tune the transforms", d: "Flip, speed, pitch, brightness — each alters the fingerprint." },
                    { n: "3", t: "Process & download", d: "FFmpeg runs in your browser via WebAssembly." },
                  ].map(({ n, t, d }) => (
                    <div key={n} className="flex gap-3">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center">{n}</span>
                      <div>
                        <p className="text-sm font-medium text-slate-300">{t}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {outputURL && (
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-center gap-3">
                <svg className="w-5 h-5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-semibold text-emerald-400">Done! Video transformed successfully.</p>
                  <p className="text-xs text-slate-500 mt-0.5">Preview above, then click Download to save.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-700 pb-4">
          VideoShift applies technical video transformations entirely in your browser.
          Uploading or distributing copyrighted content without permission remains your responsibility.
        </p>
      </main>
    </div>
  );
}
