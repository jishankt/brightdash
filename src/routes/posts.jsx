import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/dashboard/AppShell";
import PostsHero from "@/components/posts/PostsHero";
import PostStats from "@/components/posts/PostStats";
import PostGrid from "@/components/posts/PostGrid";

export const Route = createFileRoute("/posts")({
  head: () => ({
    meta: [
      { title: "Post management · octopus reach" },
      { name: "description", content: "Browse, filter and manage every published post across your channels." },
    ],
  }),
  component: PostsPage,
});

function PostsPage() {
  const [query, setQuery] = useState("");
  return (
    <AppShell search={query} onSearch={setQuery}>
      <div className="space-y-4 sm:space-y-5">
        <PostsHero />
        <PostStats />
        <PostGrid />
      </div>
    </AppShell>
  );
}