import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sso/sign-in")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/sso/sign-in"!</div>;
}
