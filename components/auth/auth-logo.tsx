"use client";

import { MessageCircleMore } from "lucide-react";

export function AuthLogo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">
        <MessageCircleMore className="h-8 w-8" />
      </div>

      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          MeChat
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Modern messaging built for everyone.
        </p>
      </div>
    </div>
  );
}