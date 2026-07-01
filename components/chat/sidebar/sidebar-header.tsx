"use client";

import { MoonStar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SidebarHeader() {
  return (
    <header className="space-y-4 border-b p-4">

      <div className="flex items-center justify-between">

        <h1 className="text-xl font-bold">
          MeChat
        </h1>

        <Button
          variant="ghost"
          size="icon"
        >
          <MoonStar className="h-5 w-5" />
        </Button>

      </div>

      <Input placeholder="Search..." />

    </header>
  );
}