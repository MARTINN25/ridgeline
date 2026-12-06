import type { Metadata } from "next";
import { Suspense } from "react";
import { Shop } from "@/components/shop/shop";

export const metadata: Metadata = { title: "Shop", description: "Sixteen coffees and six brewing tools. Filter by taste, roast, origin and price." };
export default function Page() { return <Suspense><Shop /></Suspense>; }
