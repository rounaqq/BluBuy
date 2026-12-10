import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Lock, Timer, Undo2, Wallet } from "lucide-react";
import { DealCard } from "@/components/store/deal-card";
import { HeroCarousel } from "@/components/store/hero-carousel";
import { HomeCategoryTabs } from "@/components/store/home-tabs";
import { ProductCard } from "@/components/store/product-card";
import { Rail, RailItem } from "@/components/store/rail";
import { Section, SectionTitle } from "@/components/store/section";
import { SaleCountdown } from "@/components/store/countdown";
import { formatPromise, formatTime } from "@/components/store/delivery";
import { bestSellers, isBrowsable, recommendedForYou } from "@/lib/mock/store-extra";
import { getStoreBanners } from "@/lib/store-banners";
import { getStoreCatalog } from "@/lib/store-catalog";
import { getBrandSpotlights } from "@/lib/store-content";
import { getLiveSales, getStoreCoupons } from "@/lib/store-promotions";
import { cn } from "@/lib/utils";

export const metadata = {
  title: { absolute: "BluBuy: Modern Clothing & Fashion Store" },
};

export default async function HomePage() {
  const [catalog, liveSales, coupons, banners, spotlights] = await Promise.all([getStoreCatalog(), getLiveSales(), getStoreCoupons(), getStoreBanners(), getBrandSpotlights()]);
  const sale = liveSales[0];
  // products in a live sale that can be bought now, biggest discount first
  const deals = catalog.products
    .filter((p) => p.sale && isBrowsable(p))
    .sort((a, b) => b.sale!.percent - a.sale!.percent || b.soldLast30d - a.soldLast30d)
    .slice(0, 10);
  const coupon = coupons[0];
  const best = bestSellers(catalog.products);
  const newArrivals = catalog.products.filter((p) => p.tags.includes("new") && isBrowsable(p)).slice(0, 10);
  const recommended = recommendedForYou(catalog.products);
  const categories = catalog.categories.filter((c) => c.image);
  const catCounts = new Map<string, number>();
  for (const p of catalog.products) {
    if (isBrowsable(p)) catCounts.set(p.categorySlug, (catCounts.get(p.categorySlug) ?? 0) + 1);
  }
  const tabCategories = categories.filter((c) => (catCounts.get(c.slug) ?? 0) > 0).slice(0, 5);
  const eyebrow = (label: string) => (
    <span className="inline-block text-[11px] font-semibold tracking-[0.14em] text-brand-700 uppercase">{label}</span>
  );

  return (
    <div className="pb-16 lg:pb-24">
      {/* Hero */}
      <Section className="pt-4 lg:pt-6">
        <HeroCarousel slides={banners.hero} />
      </Section>

      {/* Sale strip: soft mint promotional banner when a live sale is active */}
      {sale && (
        <Section className="mt-6 lg:mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-brand-200/80 bg-gradient-to-r from-brand-50 via-white to-brand-100/70 px-5 py-6 text-ink-900 shadow-card sm:px-8 lg:px-10">
            <div className="pointer-events-none absolute -top-24 -right-10 size-80 rounded-full bg-brand-200/35 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 left-1/4 size-72 rounded-full bg-accent-200/25 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 rounded-full bg-brand-600/10 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-600/15">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-brand-600" />
                  </span>
                  Live now, ends {formatPromise(sale.endsAt)} at {formatTime(sale.endsAt)}
                </p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-ink-900 lg:text-[30px]">{sale.name}</h2>
                <p className="mt-1.5 text-sm text-ink-600 lg:text-[15px]">
                  {sale.headline || `${sale.discountPercent}% off while the sale lasts.`}
                  {coupon ? (
                    <>
                      {" "}
                      Plus {coupon.description.toLowerCase()} with code{" "}
                      <span className="inline-flex items-center rounded-md bg-white px-2 py-0.5 font-mono text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
                        {coupon.code}
                      </span>
                    </>
                  ) : (
                    ""
                  )}
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:gap-6">
                <SaleCountdown endsAt={sale.endsAt} tone="light" size="md" />
                <Link
                  href="/deals"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-600 px-6 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-700"
                >
                  Explore deals <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Categories: 6 uniform fashion category cards */}
      <Section className="mt-14 lg:mt-20" labelledBy="home-cats">
        <SectionTitle
          id="home-cats"
          eyebrow={eyebrow("Curated collections")}
          title="Shop by category"
          description="Explore Men's, Women's, Ethnic, Western, Kids' Wear & Accessories"
          href="/s"
          linkLabel="View all styles"
        />
        <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {categories.map((c) => {
            const count = catCounts.get(c.slug) ?? 0;
            return (
              <li key={c.id}>
                <Link
                  href={`/c/${c.slug}`}
                  className="group relative block h-40 overflow-hidden rounded-2xl border border-line bg-ink-900 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-raised sm:h-44"
                >
                  <Image
                    src={c.image!}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/25 to-transparent" aria-hidden="true" />
                  <div className="relative flex h-full flex-col justify-end p-4 lg:p-5">
                    <span className="text-sm leading-tight font-semibold text-white sm:text-[15px]">{c.name}</span>
                    <span className="mt-1 flex items-center gap-1 text-xs font-medium text-brand-100">
                      {count > 0 ? `${count} items` : "Explore"}
                      <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Products in the live sales */}
      {deals.length > 0 && (
        <div className="mt-14 bg-ink-50/70 py-12 lg:mt-20 lg:py-16">
          <Section labelledBy="home-dotd">
            <SectionTitle
              id="home-dotd"
              title={sale ? `${sale.name} deals` : "On sale now"}
              description="Sale prices, charged exactly as shown at checkout"
              eyebrow={
                sale ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-1 text-xs font-semibold text-accent-900 ring-1 ring-accent-100 ring-inset">
                    <Timer size={13} aria-hidden="true" /> Ends {formatPromise(sale.endsAt)} at {formatTime(sale.endsAt)}
                  </span>
                ) : (
                  eyebrow("Limited offers")
                )
              }
              href="/deals"
              linkLabel="All deals"
            />
            <Rail label="Products on sale">
              {deals.map((product) => (
                <RailItem key={product.id} className="lg:w-[calc((100%-4*1.5rem)/5)]">
                  <DealCard product={product} />
                </RailItem>
              ))}
            </Rail>
          </Section>
        </div>
      )}

      {/* Best sellers */}
      <Section className="mt-14 lg:mt-20" labelledBy="home-best">
        <SectionTitle
          id="home-best"
          eyebrow={eyebrow("Trending now")}
          title="Best sellers"
          description="Most bought on BluBuy in the last 30 days"
          href="/s?sort=popularity"
        />
        <Rail label="Best sellers">
          {best.map((p, i) => (
            <RailItem key={p.id}>
              <ProductCard product={p} showAdd priority={i < 2} sizes="(min-width: 1024px) 16vw, 45vw" />
            </RailItem>
          ))}
        </Rail>
      </Section>

      {/* New arrivals */}
      {newArrivals.length > 0 && (
        <Section className="mt-14 lg:mt-20" labelledBy="home-new">
          <SectionTitle
            id="home-new"
            eyebrow={eyebrow("Freshly added")}
            title="New arrivals"
            description="Freshly added across every department"
            href="/s?sort=newest"
          />
          {newArrivals.length <= 5 ? (
            <div
              className={cn(
                "grid grid-cols-2 gap-4 lg:gap-5",
                newArrivals.length === 4 ? "md:grid-cols-4" : newArrivals.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-5",
              )}
            >
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p} showAdd sizes="(min-width: 1024px) 22vw, 45vw" />
              ))}
            </div>
          ) : (
            <Rail label="New arrivals">
              {newArrivals.map((p) => (
                <RailItem key={p.id}>
                  <ProductCard product={p} showAdd sizes="(min-width: 1024px) 16vw, 45vw" />
                </RailItem>
              ))}
            </Rail>
          )}
        </Section>
      )}

      {/* Promo tiles */}
      <Section className="mt-12 lg:mt-16">
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {banners.promo.map((t) => (
            <Link key={t.id} href={t.href} className="group relative block h-56 overflow-hidden rounded-3xl border border-brand-100 bg-brand-50 shadow-card lg:h-64">
              <Image
                src={t.image}
                alt={t.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className={cn("absolute inset-0", t.align === "right" ? "bg-gradient-to-l" : "bg-gradient-to-r", "from-brand-50/95 via-white/75 to-transparent")}
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-brand-50/55 md:hidden" aria-hidden="true" />
              <div className={cn("relative flex h-full flex-col justify-between p-6 lg:p-8", t.align === "right" ? "items-end text-right" : "items-start text-left")}>
                <div>
                  <p className="text-xs font-semibold tracking-wide text-brand-700 uppercase">{t.eyebrow}</p>
                  <p className="mt-2 max-w-[15rem] font-display text-2xl leading-tight font-bold text-ink-900">{t.title}</p>
                  <p className="mt-1.5 text-sm text-ink-600">{t.body}</p>
                </div>
                <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors group-hover:bg-brand-700">
                  Shop now <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Recommended with interactive category tabs */}
      <Section className="mt-14 lg:mt-20" labelledBy="home-rec">
        <SectionTitle
          id="home-rec"
          eyebrow={eyebrow("Curated for you")}
          title="Recommended for you"
          description="Top-rated picks across every category"
          href="/s"
        />
        <HomeCategoryTabs
          tabs={[
            {
              key: "all",
              label: "All picks",
              count: recommended.length,
              content: (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5">
                  {recommended.map((p) => (
                    <ProductCard key={p.id} product={p} showAdd sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 45vw" />
                  ))}
                </div>
              ),
            },
            ...tabCategories.map((c) => {
              const items = catalog.products
                .filter((p) => p.categorySlug === c.slug && isBrowsable(p))
                .sort((a, b) => b.rating - a.rating || b.soldLast30d - a.soldLast30d)
                .slice(0, 10);
              return {
                key: c.slug,
                label: c.name,
                count: items.length,
                content: (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-5">
                    {items.map((p) => (
                      <ProductCard key={p.id} product={p} showAdd sizes="(min-width: 1280px) 18vw, (min-width: 640px) 30vw, 45vw" />
                    ))}
                  </div>
                ),
              };
            }),
          ]}
        />
      </Section>

      {/* Brand spotlights: mid-page Deep Pine editorial band */}
      {spotlights.length > 0 && (
        <div className="mt-14 bg-brand-950 py-14 text-white lg:mt-20 lg:py-20">
          <Section labelledBy="home-brands">
            <div className="mb-6 flex items-end justify-between gap-4 lg:mb-8">
              <div>
                <span className="inline-block text-[11px] font-semibold tracking-[0.14em] text-accent-300 uppercase">Official brand stores</span>
                <h2 id="home-brands" className="mt-1.5 text-xl font-semibold tracking-tight text-white lg:text-[28px] lg:leading-tight">
                  Brands in the spotlight
                </h2>
                <p className="mt-1 text-sm text-brand-200 lg:text-[15px]">Verified brand stores on BluBuy</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {spotlights.map((b) => (
                <Link key={b.id} href={`/s?brand=${b.brandSlug}`} style={{ backgroundColor: b.tone }} className="group relative flex flex-col overflow-hidden rounded-2xl p-5 shadow-raised transition-transform duration-200 hover:-translate-y-0.5 lg:p-6">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-ink-600">
                    <BadgeCheck size={14} className="text-brand-600" aria-hidden="true" /> Verified brand
                  </span>
                  <span className="mt-2 font-display text-xl font-semibold tracking-tight text-ink-900 lg:text-2xl">{b.brand}</span>
                  <span className="mt-1 text-[13px] text-ink-600">{b.tagline}</span>
                  <span className="relative mt-5 aspect-[4/3] overflow-hidden rounded-xl bg-white/60">
                    <Image
                      src={b.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-900">
                    Visit store <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </Section>
        </div>
      )}

      {/* Trust strip */}
      <Section className="mt-12 lg:mt-16">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {[
            { icon: Lock, title: "Secure payments", body: "UPI, cards and EMI through RBI regulated partners. We never store card numbers." },
            { icon: Undo2, title: "Easy returns", body: "Free doorstep pickup. Refunds go back to your original payment method." },
            { icon: BadgeCheck, title: "BluBuy Assured", body: "Extra quality checks, faster delivery and simpler returns." },
            { icon: Wallet, title: "Pay on delivery", body: "Cash or UPI at your door, with no extra charge, ever." },
          ].map((t) => (
            <li key={t.title} className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-5 shadow-xs">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <t.icon size={19} strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-ink-900">{t.title}</span>
                <span className="mt-1 block text-[13px] leading-relaxed text-ink-500">{t.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
