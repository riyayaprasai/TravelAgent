import { Link, useLocation } from "react-router";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  description: string;
  ctaText?: string;
  ctaUrl?: string;
}

export function Header({ title, description, ctaText, ctaUrl }: HeaderProps) {
  const location = useLocation();

  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 px-6 py-8 border-b">
      <article className="space-y-1">
        <h1
          className={cn(
            "text-foreground",
            location.pathname === "/"
              ? "text-2xl md:text-4xl font-bold"
              : "text-xl md:text-2xl font-semibold"
          )}
        >
          {title}
        </h1>
        <p
          className={cn(
            "text-muted-foreground font-normal",
            location.pathname === "/"
              ? "text-base md:text-lg"
              : "text-sm md:text-lg"
          )}
        >
          {description}
        </p>
      </article>

      {ctaText && ctaUrl && (
        <Link to={ctaUrl}>
          <Button className="h-11 w-full md:w-[240px] gap-2">
            <Plus className="h-5 w-5" />
            <span>{ctaText}</span>
          </Button>
        </Link>
      )}
    </header>
  );
}
