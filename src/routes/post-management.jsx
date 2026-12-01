import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import PostManagement from "@/components/posts/PostManagement";

export const Route = createFileRoute("/post-management")({
  head: () => ({
    meta: [
      { title: "Post management · octopus reach" },
      { name: "description", content: "Inspect, edit and reschedule every published post across all channels." },
    ],
  }),
  component: PostManagementPage,
});

function PostManagementPage() {
  return (
    <AppShell title="Post management">
      <PostManagement />
    </AppShell>
  );
}