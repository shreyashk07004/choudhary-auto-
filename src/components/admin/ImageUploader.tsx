"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, ImagePlus, Link2, Loader2, Trash2 } from "lucide-react";
import { CarImage } from "@/components/cars/CarImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { compressImage } from "@/lib/image";

export function ImageUploader({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState("");

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    const out: string[] = [];
    for (const f of Array.from(files)) {
      try {
        out.push(await compressImage(f));
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not add photo");
      }
    }
    if (out.length) {
      onChange([...value, ...out]);
      toast.success(`${out.length} photo${out.length > 1 ? "s" : ""} added`);
    }
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const addUrl = () => {
    const u = url.trim();
    if (!/^https?:\/\/\S+$/i.test(u)) {
      toast.error("Please paste a valid image link (starting with http)");
      return;
    }
    onChange([...value, u]);
    setUrl("");
  };

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div>
      <div className="grid gap-sm sm:grid-cols-[auto_1fr]">
        <Button type="button" variant="secondary" onClick={() => fileRef.current?.click()} disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : <ImagePlus />} Upload photos
        </Button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => onFiles(e.target.files)} />
        <div className="flex gap-xs">
          <Input
            aria-label="Image URL"
            placeholder="…or paste an image link"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addUrl();
              }
            }}
          />
          <Button type="button" variant="dark" onClick={addUrl} className="shrink-0 px-md">
            <Link2 /> Add
          </Button>
        </div>
      </div>
      <p className="mt-xs text-caption text-muted">Photos are compressed in your browser. The first photo is the cover.</p>

      {value.length > 0 && (
        <ul className="mt-md grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-4">
          {value.map((src, i) => (
            <li key={`${i}-${src.slice(-24)}`} className="border border-hairline bg-canvas">
              <div className="relative aspect-[16/10] bg-surface-card">
                <CarImage src={src} alt={`Photo ${i + 1}`} sizes="200px" />
                {i === 0 && <span className="absolute left-xs top-xs bg-primary px-xs py-[2px] text-caption font-bold uppercase text-white">Cover</span>}
              </div>
              <div className="grid grid-cols-3 border-t border-hairline">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move photo up" className="flex h-10 items-center justify-center text-ink disabled:text-muted-soft">
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label="Move photo down" className="flex h-10 items-center justify-center border-x border-hairline text-ink disabled:text-muted-soft">
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} aria-label="Delete photo" className="flex h-10 items-center justify-center text-error">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
