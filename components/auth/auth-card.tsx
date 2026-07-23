"use client";

type Props = {
  children: React.ReactNode;
  title: string;
  subtitle: string;
};

export function AuthCard({
  children,
  title,
  subtitle,
}: Props) {
  return (
    <div
      className="
        w-full
        max-w-md
        rounded-2xl
        border
        bg-background
        p-8
        shadow-sm
        sm:p-10
      "
    >
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {subtitle}
        </p>
      </div>

      {children}
    </div>
  );
}