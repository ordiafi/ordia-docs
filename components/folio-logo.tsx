import Link from "next/link";
import { OrdiaMark } from "@/components/ordia-mark";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

type FolioLogoProps = {
  className?: string;
  href?: string;
};

export function FolioLogo({ className, href = "/" }: FolioLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 font-serif text-lg font-medium tracking-tight text-foreground rounded-sm",
        className
      )}
    >
      <OrdiaMark />
      {siteConfig.name}
    </Link>
  );
}
