import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import ComposerHeader from "@/components/composer/ComposerHeader";
import TargetChannels from "@/components/composer/TargetChannels";
import PostEditor from "@/components/composer/PostEditor";
import Attachments from "@/components/composer/Attachments";
import PlatformSettings from "@/components/composer/PlatformSettings";
import SchedulingPanel from "@/components/composer/SchedulingPanel";
import PreviewPanel from "@/components/composer/PreviewPanel";
import { composerChannels } from "@/lib/composerData";

export const Route = createFileRoute("/composer")({
  head: () => ({
    meta: [
      { title: "Studio composer · octopus reach" },
      {
        name: "description",
        content: "Draft, schedule and publish one post to every channel from the studio composer.",
      },
    ],
  }),
  component: ComposerPage,
});

function ComposerPage() {
  const [selected, setSelected] = useState(new Set(composerChannels.map((c) => c.key)));
  const [text, setText] = useState("");
  const [aspect, setAspect] = useState("Original");
  const [query, setQuery] = useState("");

  const toggle = (key) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <AppShell search={query} onSearch={setQuery}>
      <div className="space-y-4 sm:space-y-5">
        <ComposerHeader />
        <TargetChannels selected={selected} onToggle={toggle} />
        <PostEditor text={text} setText={setText} />
        <Attachments />
        <PlatformSettings aspect={aspect} setAspect={setAspect} />
        <SchedulingPanel />
        <PreviewPanel text={text} />
      </div>
    </AppShell>
  );
}