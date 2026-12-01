import { createFileRoute } from "@tanstack/react-router";
import PostInspector from "@/components/inspector/PostInspector";

export const Route = createFileRoute("/post-inspector")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Post inspector · octopus reach" },
      { name: "description", content: "Multi-scale engagement analytics for a single post." },
    ],
  }),
  component: PostInspector,
});