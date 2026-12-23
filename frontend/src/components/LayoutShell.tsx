import type { ReactNode } from "react";

interface LayoutShellProps {
  children: ReactNode;
  variant?: "landing" | "focused";
}

export function LayoutShell({
  children,
  variant = "focused",
}: LayoutShellProps) {
  const widthClass =
    variant === "landing"
      ? "max-w-[390px] sm:max-w-2xl lg:max-w-4xl"
      : "max-w-[390px] sm:max-w-[540px] md:max-w-[640px]";

  return (
    <div className="app-bg min-h-dvh flex flex-col">
      <main
        className={`flex-1 w-full ${widthClass} mx-auto px-5 sm:px-8 py-6 sm:py-10 flex flex-col`}
      >
        {children}
      </main>
    </div>
  );
}
