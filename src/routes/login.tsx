import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/login")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [{ title: "Sign in | CeoAgent.si" }, { name: "robots", content: "noindex" }],
  }),
  component: () => <AuthForm mode="login" />,
});
