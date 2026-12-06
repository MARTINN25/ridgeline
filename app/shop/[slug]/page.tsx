import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Product } from "@/components/shop/product";
import { ITEMS, isCoffee, item } from "@/lib/products";

export function generateStaticParams() { return ITEMS.map(i => ({ slug: i.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const it = item((await params).slug); if (!it) return {};
  return { title: it.name, description: isCoffee(it) ? `${it.name} from ${it.origin}: ${it.notes.join(", ")}.` : it.blurb };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const it = item((await params).slug); if (!it) notFound();
  return <Product slug={it.slug} />;
}
