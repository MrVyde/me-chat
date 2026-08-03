"use client";

import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function ConversationSearch({
  value,
  onChange,
}: Props) {
  const hasValue = value.trim().length > 0;

  return (
    <div className="relative">
      <Search
        className="
          absolute
          left-3
          top-1/2
          h-4
          w-4
          -translate-y-1/2
          text-muted-foreground
        "
      />

      <Input
        value={value}
        placeholder="Search conversations..."
        className="px-9"
        onChange={(event) =>
          onChange(event.target.value)
        }
      />

      {hasValue && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onChange("")}
          className="
            absolute
            right-1
            top-1/2
            h-7
            w-7
            -translate-y-1/2
          "
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}