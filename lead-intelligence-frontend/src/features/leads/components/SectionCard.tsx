import { ReactNode } from "react";

interface SectionCardProps {
  children: ReactNode;
  className?: string;
}

export function SectionCard({ children, className = "p-5" }: SectionCardProps) {
  return <article className={`glass-card ${className}`}>{children}</article>;
}