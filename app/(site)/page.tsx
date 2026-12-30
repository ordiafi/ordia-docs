import Link from "next/link";
import { AdSlot } from "@/components/ads/ad-slot";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { hasAdsensePlacement } from "@/lib/ads-config";
import { siteConfig } from "@/lib/site-config";

const pillars = [
  {
    title: "User guides",
    body: "Set up your books, send e-invoices, run payroll and close the month, step by step.",
  },
  {
    title: "Developer reference",
    body: "The API, webhooks, SDKs and the ordia CLI, with examples you can run.",
  },
  {
    title: "Self-hosting",
    body: "Run Ordia on your own servers or cloud with Docker Compose, Helm or Dokploy.",
  },
];

export default function HomePage() {
  const homeAd = hasAdsensePlacement("home");

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 md:pt-32">
          <p className="text-sm font-medium tracking-wide text-foreground uppercase">
            Ordia Finance documentation
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.15] tracking-tight text-balance text-foreground md:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/docs" className={buttonVariants({ size: "lg" })}>
              Read the docs
            </Link>
          </div>
        </section>

        {homeAd ? (
          <section className="border-t border-border px-6 py-10">
            <div className="mx-auto max-w-3xl">
              <AdSlot placement="home" />
            </div>
          </section>
        ) : null}

        <section className="border-t border-border bg-muted">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-3">
            {pillars.map((item) => (
              <div key={item.title} className="space-y-2">
                <h2 className="font-serif text-lg font-medium tracking-tight text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
