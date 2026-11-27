import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const sizes = {
    sm: { box: "h-8 w-8", text: "text-lg" },
    md: { box: "h-10 w-10", text: "text-xl" },
    lg: { box: "h-14 w-14", text: "text-2xl" },
  };
  const s = sizes[size];

  return (
    <Link to="/" className={cn("flex items-center gap-2.5 group", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-md transition group-hover:scale-105 group-hover:shadow-lg",
          s.box
        )}
      >
        <span className="font-display font-bold text-white tracking-tight text-[0.7em]">
          DGP
        </span>
        <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-gold-400 border-2 border-white" />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-display font-bold text-dark tracking-tight", s.text)}>
            Desi Gift
          </span>
          <span className="text-[0.65em] font-medium uppercase tracking-[0.2em] text-primary-600">
            Portal
          </span>
        </div>
      )}
    </Link>
  );
}
