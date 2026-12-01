import { createFileRoute } from "@tanstack/react-router";
import WorkspaceAuth from "@/components/auth/WorkspaceAuth";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Sign in · octopus reach" },
      { name: "description", content: "Sign in to your octopus reach workspace." },
    ],
  }),
  component: WorkspaceAuth,
});