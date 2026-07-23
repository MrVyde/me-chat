"use client";

type Props = {
  title: string;
  description: string;
};

export function AuthHeader({
  title,
  description,
}: Props) {
  return (
    <div className="space-y-2 text-center">
      <h2 className="text-2xl font-semibold">
        {title}
      </h2>

      <p className="text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}