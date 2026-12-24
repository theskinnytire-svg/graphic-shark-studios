import { createFileRoute, redirect } from "@tanstack/react-router";

/** Address used by the previous site. */
export const Route = createFileRoute("/demo")({
  beforeLoad: () => {
    throw redirect({ to: "/contact", search: { topic: "demo" }, statusCode: 301 });
  },
});
