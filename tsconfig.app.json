import { useRef, useState, useCallback } from "react";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

export interface TransformOptions {
  flip: boolean;
  speedFactor: number;
  pitchFactor: number;
  brightness: number;
  contrast: number;
  addNoise: boolean;
  addWatermark: boolean;
  watermarkText: string;
}

export interface FFmpegState {
  loaded: boolean;
  loading: boolean;
  processing: boolean;
  progress: number;
  log: string;
  error: string | null;
}

const CDN_BASE = "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";

export function useFFmpeg() {
  const ffmpegRef = useRef<FFmpeg | null>(null);
  const [state, setState] = useState<FFmpegState>({
    loaded: false,
    loading: false,
    processing: false,
    progress: 0,
    log: "",
    error: null,
  });

  const update = (partial: Partial<FFmpegState>) =>
    setState((prev) => ({ ...prev, ...partial }));

  const load = useCallback(async () => {
    if (ffmpegRef.current?.loaded) return;
    update({ loading: true, error: null });
    try {
      const ffmpeg = new FFmpeg();
      ffmpegRef.current = ffmpeg;

      ffmpeg.on("log", ({ message }) => update({ log: message }));
      ffmpeg.on("progress", ({ progress }) =>
        update({ progress: Math.round(Math.min(progress, 1) * 100) })
      );

      await ffmpeg.load({
        coreURL: await toBlobURL(
          `${CDN_BASE}/ffmpeg-core.js`,
          "text/javascript"
        ),
        wasmURL: await toBlobURL(
          `${CDN_BASE}/ffmpeg-core.wasm`,
          "application/wasm"
        ),
      });

      update({ loaded: true, loading: false });
    } catch (err) {
      update({
        loading: false,
        error: err instanceof Error ? err.message : "Failed to load FFmpeg",
      });
    }
  }, []);

  const processVideo = useCallback(
    async (file: File, options: TransformOptions): Promise<Blob | null> => {
      const ffmpeg = ffmpegRef.current;
      if (!ffmpeg?.loaded) {
        update({ error: "FFmpeg is not loaded yet." });
        return null;
      }

      update({ processing: true, progress: 0, error: null, log: "" });

      try {
        const inputName = "input.mp4";
        const outputName = "output.mp4";

        await ffmpeg.writeFile(inputName, await fetchFile(file));

        const videoFilters: string[] = [];
        const audioFilters: string[] = [];

        if (options.flip) videoFilters.push("hflip");

        if (options.speedFactor !== 1.0) {
          const pts = (1 / options.speedFactor).toFixed(4);
          videoFilters.push(`setpts=${pts}*PTS`);
        }

        const brightnessNorm = (options.brightness - 1).toFixed(3);
        const contrastVal = options.contrast.toFixed(3);
        videoFilters.push(`eq=brightness=${brightnessNorm}:contrast=${contrastVal}`);

        if (options.speedFactor !== 1.0) {
          const tempo = Math.max(0.5, Math.min(2.0, options.speedFactor)).toFixed(4);
          audioFilters.push(`atempo=${tempo}`);
        }

        if (options.pitchFactor !== 1.0) {
          audioFilters.push(
            `asetrate=44100*${options.pitchFactor.toFixed(4)},aresample=44100`
          );
        }

        const vf = videoFilters.length > 0 ? videoFilters.join(",") : "null";
        const af = audioFilters.length > 0 ? audioFilters.join(",") : "anull";

        let args: string[];

        if (options.addNoise) {
          args = [
            "-i", inputName,
            "-f", "lavfi",
            "-i", "aevalsrc=sin(2*PI*440*t)*0.003:s=44100:c=stereo",
            "-filter_complex",
            `[0:v]${vf}[vout];[0:a]${af}[amain];[1:a][amain]amix=inputs=2:duration=first:weights=0.04 1[aout]`,
            "-map", "[vout]",
            "-map", "[aout]",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "24",
            "-c:a", "aac", "-b:a", "128k",
            "-movflags", "+faststart",
            "-y", outputName,
          ];
        } else {
          args = [
            "-i", inputName,
            "-vf", vf,
            "-af", af,
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "24",
            "-c:a", "aac", "-b:a", "128k",
            "-movflags", "+faststart",
            "-y", outputName,
          ];
        }

        await ffmpeg.exec(args);

        if (options.addWatermark && options.watermarkText.trim()) {
          const wName = "watermarked.mp4";
          const safeText = options.watermarkText
            .replace(/\\/g, "\\\\")
            .replace(/'/g, "\\'")
            .replace(/:/g, "\\:");
          const drawtext = [
            `text='${safeText}'`,
            `fontsize=24`,
            `fontcolor=white@0.25`,
            `x=mod(t*55\\,w-text_w)`,
            `y=mod(t*38\\,h-text_h)`,
            `shadowcolor=black@0.2`,
            `shadowx=1`,
            `shadowy=1`,
          ].join(":");

          await ffmpeg.exec([
            "-i", outputName,
            "-vf", `drawtext=${drawtext}`,
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "24",
            "-c:a", "copy",
            "-y", wName,
          ]);

          const wData = await ffmpeg.readFile(wName);
          await ffmpeg.writeFile(outputName, wData);
          await ffmpeg.deleteFile(wName).catch(() => {});
        }

        const data = await ffmpeg.readFile(outputName);
        const blob = new Blob([data], { type: "video/mp4" });

        await ffmpeg.deleteFile(inputName).catch(() => {});
        await ffmpeg.deleteFile(outputName).catch(() => {});

        update({ processing: false, progress: 100 });
        return blob;
      } catch (err) {
        update({
          processing: false,
          error: err instanceof Error ? err.message : "Processing failed",
        });
        return null;
      }
    },
    []
  );

  return { state, load, processVideo };
}
