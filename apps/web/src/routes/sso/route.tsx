import { createFileRoute, Outlet } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/sso")({
  component: SSORouteLayout,
});

function SSORouteLayout() {
  return (
    <main>
      <section className="min-h-screen w-full overflow-hidden bg-[#0e0f15] text-foreground">
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8 sm:px-6">
          <div className="mb-6 flex items-center gap-2 animate-fade-in">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary shadow-glow">
              <MessageCircle
                className="h-5 w-5 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Pulse <span className="text-gradient">Chat</span>
            </span>
          </div>
          <div className="w-full max-w-md animate-fade-in">
            <Outlet />
          </div>
        </div>
      </section>
    </main>
  );
}
