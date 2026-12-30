import { focusRing } from "@/lib/a11y";
import { i18n } from "@/lib/i18n";
import { createTranslator } from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

export const FOLIO_URL = "https://github.com/nizarsyahmi37/folio";

/** "Built with Folio": credits the documentation framework behind this site. */
export function FolioCredit({ lang = i18n.defaultLanguage, className }: { lang?: string; className?: string }) {
  const t = createTranslator(lang);
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {t("builtWith")}{" "}
      <a
        href={FOLIO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex min-h-11 items-center text-foreground underline decoration-border underline-offset-[3px] hover:decoration-foreground",
          focusRing
        )}
      >
        Folio
        <span className="sr-only"> {t("newTab")}</span>
      </a>
    </p>
  );
}
