import type { Metadata } from "next";
import LatestGuidesSection from "@/components/LatestGuidesSection";
import StoreList from "@/components/StoreList";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { Store } from "@/lib/types";

export const dynamic = "force-dynamic";
// Never cache Supabase reads: without this, Next.js caches the fetch
// result from the first request and later SQL edits (new store
// descriptions) would not show up until a redeploy.
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Browse Stores",
  description:
    "Explore all stores on PawCoupons to find active coupon codes, promo deals, and savings across food, pharmacy, toys, litter and subscription boxes.",
  alternates: {
    canonical: "/stores",
  },
  openGraph: {
    title: "Browse Stores | PawCoupons",
    description:
      "Explore all stores on PawCoupons to find active coupon codes, promo deals, and savings across food, pharmacy, toys, litter and subscription boxes.",
    url: "/stores",
    type: "website",
  },
};

export default async function StoresPage() {
  let stores: Store[] = [];
  if (isSupabaseConfigured()) {
    const { data } = await supabase
      .from("stores")
      .select("*")
      .order("name", { ascending: true });
    stores = ((data ?? []) as Store[]).filter((s) => Boolean(s.slug));
  }

  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcoupons.com"
  )
    .trim()
    .replace(/\/+$/, "");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Stores",
        item: `${baseUrl}/stores`,
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <h1 className="text-3xl font-extrabold">Browse Stores</h1>
      <p className="mt-2 text-slate-600">
        Every pet store on PawCoupons, from food and treats to pharmacy and subscription boxes.
      </p>

      {stores.length === 0 ? (
        <div className="mt-8 rounded-2xl border bg-white p-10 text-center">
          <p className="font-semibold">No stores yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Stores will appear here once the database is connected and seeded.
          </p>
        </div>
      ) : (
                <StoreList stores={stores} />
      )}

      <LatestGuidesSection className="mt-12" />
    </div>
  );
}
