import { ReactNode } from "react";

const colorMap: Record<string, string> = {
  yellow: "bg-yellow",
  blue: "bg-blue text-white",
  coral: "bg-coral",
  lime: "bg-lime",
  orange: "bg-orange",
};

export default function Badge({
  children,
  color = "yellow",
}: {
  children: ReactNode;
  color?: keyof typeof colorMap;
}) {
  return (
    <span
      className={`inline-block text-xs font-bold font-display px-2.5 py-1 border-2 border-ink dark:border-white rounded-md text-ink ${colorMap[color]}`}
    >
      {children}
    </span>
  );
}
