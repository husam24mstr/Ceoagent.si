import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/signup")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [{ title: "Create free account | CeoAgent.si" }, { name: "robots", content: "noindex" }],
  }),
  component: () => <AuthForm mode="signup" />,
});
