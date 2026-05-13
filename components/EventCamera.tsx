"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import imageCompression from "browser-image-compression";
import { apiJson } from "@/lib/api";

type Props = {
  slug: string;
  canUpload: boolean;
  onUploaded?: () => void;
};

export function EventCamera({ slug, canUpload, onUploaded }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(false);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => {
    if (!canUpload) return;

    let cancelled = false;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        setError("Не удалось открыть камеру. Разрешите доступ в браузере.");
      }
    })();

    return () => {
      cancelled = true;
      stopStream();
    };
  }, [canUpload, stopStream]);

  async function captureAndUpload() {
    if (!canUpload || busy || cooldown || !videoRef.current) return;

    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);

    setBusy(true);
    try {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob"))), "image/jpeg", 0.92);
      });

      const file = new File([blob], "capture.jpg", { type: "image/jpeg" });

      const compressed = await imageCompression(file, {
        maxWidthOrHeight: 1920,
        maxSizeMB: 1,
        useWebWorker: true,
        initialQuality: 0.85,
      });

      const form = new FormData();
      form.append("photo", compressed, "photo.jpg");

      await apiJson(`/events/${slug}/photos`, {
        method: "POST",
        body: form,
      });

      setCooldown(true);
      window.setTimeout(() => setCooldown(false), 1500);
      onUploaded?.();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setBusy(false);
    }
  }

  if (!canUpload) {
    return (
      <p className="text-sm text-neutral-600">
        Войдите по коду мероприятия или войдите как организатор, чтобы загружать фото.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
      )}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black">
        <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
      </div>
      <button
        type="button"
        onClick={() => void captureAndUpload()}
        disabled={busy || cooldown}
        className="w-full rounded-xl bg-neutral-900 px-4 py-3 font-medium text-white disabled:opacity-50"
      >
        {busy ? "Отправка…" : cooldown ? "Подождите…" : "Сделать фото"}
      </button>
      <p className="text-xs text-neutral-500">
        Загрузки ограничены по частоте на сервере (защита от перегрузки).
      </p>
    </div>
  );
}
