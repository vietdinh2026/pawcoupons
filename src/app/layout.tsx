import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import "./globals.css";

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawcoupons.com";
const siteUrl = rawSiteUrl.trim().replace(/\/+$/, "") || "https://pawcoupons.com";

const defaultTitle = "PawCoupons — Verified Pet Coupons & Promo Codes";
const defaultDescription =
  "Find working coupon codes and deals for pet stores. Save on pet food, treats, pharmacy, toys, litter and subscription boxes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | PawCoupons",
  },
  description: defaultDescription,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    siteName: "PawCoupons",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  other: {
    // FlexOffers site verification (account declined 2026-11-29; tag kept for now, remove in a later cleanup)
    "fo-verify": "64944693-560e-4e5f-ba42-3561c06ba6af",
    // Pinterest website claim for pawcoupons.com (DealNest account, 2026-12-01)
    "p:domain_verify": "8fa5e073f79954d33fbe8b11f0eef8e9",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900 antialiased">
        <Navbar />

        <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-8">{children}</main>

        <footer className="border-t border-white/20 bg-gradient-to-r from-brand-600 via-brand-700 to-slate-900 text-slate-200">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/disclosure" className="hover:text-white">
                Affiliate Disclosure
              </Link>
              <Link href="/guides" className="hover:text-white">
                Savings Guides
              </Link>
              <Link href="/submit" className="hover:text-white">
                Submit a Coupon
              </Link>
              <Link href="/stores" className="hover:text-white">
                All Stores
              </Link>
              <a
                href="https://www.facebook.com/pawcoupons"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Follow us on Facebook
              </a>
            </nav>
            <p className="mt-4 text-white/70">
              PawCoupons is a coupon-sharing site. We may earn a commission when you shop
              through links on this site, at no extra cost to you. See our{" "}
              <Link href="/disclosure" className="text-white underline hover:text-brand-100">
                Affiliate Disclosure
              </Link>
              .
            </p>

            <p className="mt-2 text-white/70">
              Want daily verified promo codes? Follow our Facebook page for
              flash deals.
            </p>
            <p className="mt-2 text-white/70">© {new Date().getFullYear()} PawCoupons. All rights reserved.</p> {new Date().getFullYear()} PawCoupons. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
