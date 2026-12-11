import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/donar/")({
  beforeLoad: () => {
    throw redirect({ to: "/quienes-somos", hash: "colabora", replace: true, statusCode: 301 });
  },
});
