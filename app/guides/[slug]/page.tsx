import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideView } from "@/components/guide";
import { GUIDES } from "@/lib/products";

type P = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return GUIDES.map(g => ({ slug: g.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const g = GUIDES.find(x => x.slug === slug);
  return g ? { title: `${g.name} guide`, description: g.intro } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params; const g = GUIDES.find(x => x.slug === slug);
  if (!g) notFound();
  return <GuideView slug={g.slug} />;
}
