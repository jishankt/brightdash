import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import StudioComposer from "@/components/composer/StudioComposer";

export const Route = createFileRoute("/studio-composer")({
  head: () => ({
    meta: [
      { title: "Studio composer · octopus reach" },
      { name: "description", content: "Compose one post and publish it across every connected channel." },
    ],
  }),
  component: StudioComposerPage,
});

function StudioComposerPage() {
  return (
    <AppShell title="Studio composer">
      <StudioComposer />
    </AppShell>
  );
}