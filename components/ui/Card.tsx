import { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  bg?: string;
  hover?: boolean;
}

export default function Card({
  children,
  bg = "bg-white dark:bg-ink",
  hover = true,
  className = "",
  ...rest
}: CardProps) {
  return (
    <div
      className={`border-3 border-ink dark:border-white rounded-brut shadow-brut ${bg} ${
        hover
          ? "transition-transform duration-200 hover:-translate-y-1 hover:translate-x-1 hover:shadow-brut-hover"
          : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
