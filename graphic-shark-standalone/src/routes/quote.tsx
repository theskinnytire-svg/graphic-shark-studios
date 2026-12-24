import { createFileRoute, redirect } from "@tanstack/react-router";

/** Address used by the previous site. */
export const Route = createFileRoute("/quote")({
  beforeLoad: () => {
    throw redirect({ to: "/start", statusCode: 301 });
  },
});
