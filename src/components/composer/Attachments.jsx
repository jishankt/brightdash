import { Image as ImageIcon, Video, Plus, Link as LinkIcon } from "lucide-react";
import { toast } from "sonner";

function Field({ label, placeholder, kind, btnLabel, onClick }) {
  return (
    <div>
      <p className="text-[12px] font-semibold text-brand-ink/70">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          onClick={() => toast(`Choose ${kind}`)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3.5 py-2.5 text-[12.5px] font-semibold text-brand-ink hover:bg-muted"
        >
          {kind === "image" ? <ImageIcon className="h-4 w-4" /> : <Video className="h-4 w-4" />}
          Choose {kind === "image" ? "Image(s)" : "Video File"}
        </button>
        <div className="flex min-w-[180px] flex-1 items-center gap-2 rounded-xl border border-border bg-white px-3">
          <LinkIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            placeholder={placeholder}
            className="w-full bg-transparent py-2.5 text-[12.5px] text-brand-ink outline-none placeholder:text-muted-foreground/70"
          />
        </div>
        <button
          onClick={onClick}
          className="inline-flex items-center gap-1 rounded-xl bg-brand-tangerine px-3.5 py-2.5 text-[12.5px] font-bold text-white"
        >
          <Plus className="h-4 w-4" /> {btnLabel}
        </button>
      </div>
    </div>
  );
}

export default function Attachments() {
  return (
    <div className="surface space-y-5 p-5 sm:p-6">
      <Field
        label="Images & Photo Carousel"
        placeholder="or paste image URL…"
        kind="image"
        btnLabel="Add"
        onClick={() => toast("Image added to carousel")}
      />
      <div className="h-px bg-border" />
      <Field
        label="Video & Shorts Attachment"
        placeholder="or paste video URL…"
        kind="video"
        btnLabel="Set"
        onClick={() => toast("Video attached")}
      />
    </div>
  );
}