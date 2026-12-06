/* Everything the shop sells. Prices are for 250 g. */
export type Taste = "berry" | "cocoa" | "citrus" | "caramel" | "floral";
export type Roast = "light" | "medium" | "dark";
export type Process = "washed" | "natural" | "honey";

export const TASTES: { id: Taste; color: string; soft: string; ink: string; words: string }[] = [
  { id: "berry", color: "#E23D6D", soft: "#FBE3EA", ink: "#FFFFFF", words: "raspberry, blackcurrant, red grape" },
  { id: "cocoa", color: "#7A4A2E", soft: "#EFE2D6", ink: "#FFFFFF", words: "dark chocolate, cocoa nib, hazelnut" },
  { id: "citrus", color: "#FFC83A", soft: "#FFF1C4", ink: "#191712", words: "lemon, orange peel, bergamot" },
  { id: "caramel", color: "#EE8A2B", soft: "#FCE5CC", ink: "#191712", words: "toffee, brown sugar, honey" },
  { id: "floral", color: "#A98BEA", soft: "#ECE4FB", ink: "#191712", words: "jasmine, lavender, rose tea" },
];
export const taste = (id: Taste) => TASTES.find(t => t.id === id)!;

export interface Coffee {
  slug: string; name: string; origin: string; farm: string; altitude: number; process: Process; roast: Roast;
  tastes: Taste[]; notes: string[]; price: number; rating: number; bag: string; dot: string; fresh?: boolean;
}

export const COFFEES: Coffee[] = [
  { slug: "el-paraiso", name: "El Paraíso", origin: "Colombia", farm: "Finca El Paraíso, Huila", altitude: 2050, process: "washed", roast: "light", tastes: ["citrus", "floral"], notes: ["bergamot", "jasmine", "panela"], price: 19, rating: 4.9, bag: "#FFC83A", dot: "#191712", fresh: true },
  { slug: "halo-beriti", name: "Halo Beriti", origin: "Ethiopia", farm: "Halo Beriti station, Yirgacheffe", altitude: 2100, process: "washed", roast: "light", tastes: ["floral", "citrus"], notes: ["lavender", "lemon", "black tea"], price: 21, rating: 4.8, bag: "#A98BEA", dot: "#F4F0E6" },
  { slug: "nyeri-peak", name: "Nyeri Peak", origin: "Kenya", farm: "Gatomboya co-op, Nyeri", altitude: 1900, process: "washed", roast: "light", tastes: ["berry", "citrus"], notes: ["blackcurrant", "grapefruit", "tomato leaf"], price: 22, rating: 4.7, bag: "#E23D6D", dot: "#FFC83A", fresh: true },
  { slug: "sunday-natural", name: "Sunday Natural", origin: "Ethiopia", farm: "Guji highlands", altitude: 1950, process: "natural", roast: "light", tastes: ["berry", "floral"], notes: ["strawberry", "rose", "milk chocolate"], price: 20, rating: 4.8, bag: "#F2648A", dot: "#191712" },
  { slug: "orange-grove", name: "Orange Grove", origin: "Costa Rica", farm: "Las Lajas, Central Valley", altitude: 1500, process: "honey", roast: "medium", tastes: ["citrus", "caramel"], notes: ["orange peel", "honey", "almond"], price: 18, rating: 4.6, bag: "#F08A24", dot: "#F4F0E6", fresh: true },
  { slug: "tuesday-blend", name: "Tuesday Blend", origin: "Colombia + Brazil", farm: "Our house blend", altitude: 1400, process: "washed", roast: "medium", tastes: ["caramel", "cocoa"], notes: ["toffee", "milk chocolate", "roasted nuts"], price: 15, rating: 4.7, bag: "#2F6B4A", dot: "#FFC83A", fresh: true },
  { slug: "panela", name: "Panela", origin: "Colombia", farm: "La Esperanza, Nariño", altitude: 1800, process: "honey", roast: "medium", tastes: ["caramel", "berry"], notes: ["brown sugar", "red apple", "cherry"], price: 18, rating: 4.6, bag: "#EE8A2B", dot: "#191712" },
  { slug: "cerrado-gold", name: "Cerrado Gold", origin: "Brazil", farm: "Fazenda Bela Vista, Cerrado", altitude: 1100, process: "natural", roast: "medium", tastes: ["cocoa", "caramel"], notes: ["hazelnut", "cocoa", "caramel"], price: 14, rating: 4.5, bag: "#C99A3B", dot: "#191712" },
  { slug: "lemon-drop", name: "Lemon Drop", origin: "Rwanda", farm: "Gitesi station, Karongi", altitude: 1750, process: "washed", roast: "light", tastes: ["citrus"], notes: ["lemon candy", "green apple", "cane sugar"], price: 19, rating: 4.5, bag: "#FFE06A", dot: "#2F6B4A" },
  { slug: "black-forest", name: "Black Forest", origin: "Guatemala", farm: "Finca La Bolsa, Huehuetenango", altitude: 1650, process: "washed", roast: "dark", tastes: ["cocoa", "berry"], notes: ["dark chocolate", "cherry", "molasses"], price: 17, rating: 4.6, bag: "#4A2B22", dot: "#E23D6D" },
  { slug: "night-shift", name: "Night Shift", origin: "Sumatra", farm: "Gayo highlands, Aceh", altitude: 1300, process: "natural", roast: "dark", tastes: ["cocoa"], notes: ["cocoa nib", "cedar", "dark caramel"], price: 16, rating: 4.4, bag: "#191712", dot: "#EE8A2B" },
  { slug: "honey-jar", name: "Honey Jar", origin: "El Salvador", farm: "Finca Santa Rosa", altitude: 1450, process: "honey", roast: "medium", tastes: ["caramel", "floral"], notes: ["honey", "peach", "chamomile"], price: 18, rating: 4.7, bag: "#F6B13C", dot: "#7A4A2E" },
  { slug: "jasmine-hill", name: "Jasmine Hill", origin: "Panama", farm: "Boquete, Chiriquí", altitude: 1700, process: "washed", roast: "light", tastes: ["floral"], notes: ["jasmine", "white peach", "honeysuckle"], price: 26, rating: 4.9, bag: "#CDB9F5", dot: "#191712" },
  { slug: "red-barn", name: "Red Barn", origin: "Burundi", farm: "Kayanza hills", altitude: 1850, process: "natural", roast: "medium", tastes: ["berry", "caramel"], notes: ["raspberry jam", "red grape", "toffee"], price: 19, rating: 4.5, bag: "#C8303F", dot: "#F4F0E6" },
  { slug: "old-brown", name: "Old Brown", origin: "Peru", farm: "Cajamarca co-op", altitude: 1600, process: "washed", roast: "dark", tastes: ["cocoa", "caramel"], notes: ["baking chocolate", "walnut", "burnt sugar"], price: 15, rating: 4.3, bag: "#7A4A2E", dot: "#FFC83A" },
  { slug: "decaf-dusk", name: "Decaf Dusk", origin: "Mexico", farm: "Chiapas, mountain water decaf", altitude: 1350, process: "washed", roast: "medium", tastes: ["cocoa", "citrus"], notes: ["cocoa", "orange", "graham"], price: 16, rating: 4.4, bag: "#3C5A8A", dot: "#FFC83A" },
];
export const byTaste = (t: Taste) => COFFEES.filter(c => c.tastes[0] === t).concat(COFFEES.filter(c => c.tastes[0] !== t && c.tastes.includes(t)));

/* ---------- brewing tools ---------- */
export interface Tool { slug: string; name: string; price: number; blurb: string; art: "v60" | "aeropress" | "kettle" | "grinder" | "scale" | "filters" | "frenchpress"; rating: number }
export const TOOLS: Tool[] = [
  { slug: "pour-over-cone", name: "Pour-over cone", price: 28, blurb: "Ceramic cone for one or two cups. Holds heat, easy to clean.", art: "v60", rating: 4.8 },
  { slug: "press-brewer", name: "Press brewer", price: 39, blurb: "A travel-friendly press that makes a clean, strong cup in two minutes.", art: "aeropress", rating: 4.7 },
  { slug: "gooseneck-kettle", name: "Gooseneck kettle", price: 64, blurb: "A thin spout for a slow, even pour. 0.9 litre, works on any hob.", art: "kettle", rating: 4.6 },
  { slug: "hand-grinder", name: "Hand grinder", price: 89, blurb: "Steel burrs, 30 grind steps, enough for a whole pot in a minute.", art: "grinder", rating: 4.8 },
  { slug: "brew-scale", name: "Brew scale", price: 45, blurb: "Weighs to 0.1 g and times your pour on the same screen.", art: "scale", rating: 4.5 },
  { slug: "paper-filters", name: "Paper filters, 100", price: 9, blurb: "Unbleached cone filters that fit the pour-over cone.", art: "filters", rating: 4.4 },
];

export type Item = Coffee | Tool;
export const isCoffee = (x: Item): x is Coffee => "roast" in x;
export const ITEMS: Item[] = [...COFFEES, ...TOOLS];
export const item = (slug: string) => ITEMS.find(i => i.slug === slug);
export const inStock = (slug: string) => slug !== "jasmine-hill";

export const SIZES = [250, 500, 1000] as const;
export type Size = (typeof SIZES)[number];
export const GRINDS = ["Whole bean", "Espresso", "Filter", "French press"] as const;
const MULT: Record<number, number> = { 0: 1, 250: 1, 500: 1.85, 1000: 3.4 };
/* price of one unit: size changes it, a subscription takes 15% off */
export const unitPrice = (slug: string, size: number, every: number) => {
  const p = item(slug)?.price ?? 0;
  return Math.round(p * (MULT[size] ?? 1) * (every ? 0.85 : 1) * 100) / 100;
};
export const money = (n: number) => `$${n.toFixed(2).replace(/\.00$/, "")}`;

/* the flavour wheel: five scores out of 10, worked out from roast, process and tastes */
export const wheel = (c: Coffee) => {
  const r = { light: 0, medium: 1, dark: 2 }[c.roast], has = (t: Taste) => (c.tastes.includes(t) ? 1 : 0);
  return [
    ["Acidity", 8 - r * 2.5 + has("citrus") * 1.5 + has("berry")],
    ["Sweetness", 5 + has("caramel") * 2.5 + has("berry") * 1.5 + (c.process === "honey" ? 1.5 : c.process === "natural" ? 1 : 0)],
    ["Body", 4 + r * 2 + has("cocoa") * 1.5 + (c.process === "natural" ? 1 : 0)],
    ["Bitterness", 2 + r * 2.5 + has("cocoa")],
    ["Aroma", 6 + has("floral") * 3 + has("citrus") - r * .5],
  ].map(([k, v]) => [k as string, Math.max(1, Math.min(10, Math.round(v as number)))] as [string, number]);
};

export const RECIPES = [
  { id: "V60", dose: "15 g", water: "250 ml at 94°C", time: "2:45", steps: ["Rinse the filter and warm the cone.", "Bloom with 45 ml for 30 seconds.", "Pour to 150 ml in slow circles.", "Pour to 250 ml and let it drain."] },
  { id: "AeroPress", dose: "16 g", water: "220 ml at 90°C", time: "2:00", steps: ["Add coffee and all the water.", "Stir three times, fit the cap.", "Wait until 1:30.", "Press gently for 30 seconds."] },
  { id: "Espresso", dose: "18 g", water: "36 g out at 93°C", time: "0:28", steps: ["Grind fine and level the basket.", "Tamp flat and firm.", "Start the shot at once.", "Stop at 36 g in the cup."] },
];

export interface Review { who: string; stars: number; text: string; slug?: string }
export const REVIEWS: Review[] = [
  { who: "Marta K.", stars: 5, slug: "el-paraiso", text: "First time I ordered by taste and not by country. I got exactly the cup I wanted." },
  { who: "Jon P.", stars: 5, slug: "lemon-drop", text: "It really does taste of lemon. The roast date on the bag was four days old." },
  { who: "Devon R.", stars: 5, slug: "tuesday-blend", text: "My house coffee now. Sweet, easy, and it holds up in milk." },
  { who: "Aiko S.", stars: 4, slug: "nyeri-peak", text: "Blackcurrant, loud and clear. Skipping a delivery took two taps." },
  { who: "Lena H.", stars: 5, slug: "jasmine-hill", text: "Smells like a flower shop when you open the bag. Worth every cent." },
  { who: "Sam O.", stars: 4, slug: "black-forest", text: "Dark, but not burnt. Tastes like a cherry dipped in chocolate." },
  { who: "Priya N.", stars: 5, slug: "sunday-natural", text: "Strawberry jam in a cup. My friends did not believe it was just coffee." },
  { who: "Tomás R.", stars: 5, slug: "panela", text: "Brown sugar sweetness without adding any. I drink it black now." },
  { who: "Hannah W.", stars: 4, slug: "honey-jar", text: "Soft, peachy, calm. The quiz picked it for me and it was right." },
  { who: "Marcus B.", stars: 5, slug: "night-shift", text: "The heaviest coffee here and I mean that as a compliment." },
  { who: "Elif D.", stars: 5, slug: "orange-grove", text: "Orange peel and honey. I have reordered it three Tuesdays in a row." },
  { who: "Noah F.", stars: 4, slug: "cerrado-gold", text: "Hazelnut and cocoa, a perfect espresso for the price." },
];
export const reviewsFor = (slug: string) => { const k = [...slug].reduce((a, ch) => a + ch.charCodeAt(0), 0); return [0, 1, 2, 3].map(i => REVIEWS[(k + i * 2) % REVIEWS.length]); };

/* ---------- brew guides ---------- */
export interface Guide { slug: string; name: string; art: Tool["art"]; time: string; ratio: number; grind: string; intro: string; steps: { t: string; s: number }[] }
export const GUIDES: Guide[] = [
  { slug: "pour-over", name: "Pour-over", art: "v60", time: "3 min", ratio: 16.5, grind: "Filter, like table salt", intro: "The clearest cup. Best for light roasts where you want to taste the fruit.", steps: [{ t: "Rinse the filter with hot water and empty the cup.", s: 20 }, { t: "Add the coffee and pour three times its weight. Let it bloom.", s: 35 }, { t: "Pour in slow circles up to 60% of the water.", s: 40 }, { t: "Pour the rest in the middle and let it drain.", s: 70 }] },
  { slug: "press", name: "Press brewer", art: "aeropress", time: "2 min", ratio: 14, grind: "Between espresso and filter", intro: "Forgiving and fast. Good for any roast, great for travel.", steps: [{ t: "Add the coffee, then all the water.", s: 15 }, { t: "Stir three times and fit the cap.", s: 15 }, { t: "Wait.", s: 60 }, { t: "Press down slowly and stop when it hisses.", s: 30 }] },
  { slug: "french-press", name: "French press", art: "frenchpress", time: "5 min", ratio: 15, grind: "Coarse, like sea salt", intro: "Heavy and rich. The one for dark roasts and slow mornings.", steps: [{ t: "Add the coffee and pour all the water over it.", s: 20 }, { t: "Leave it alone with the lid off.", s: 240 }, { t: "Break the crust with a spoon and skim the top.", s: 20 }, { t: "Press halfway and pour gently.", s: 20 }] },
  { slug: "espresso", name: "Espresso", art: "grinder", time: "30 sec", ratio: 2, grind: "Fine, like flour", intro: "Small, thick and sweet. Change one thing at a time until it tastes right.", steps: [{ t: "Grind into the basket and level it.", s: 15 }, { t: "Tamp flat with firm, even pressure.", s: 10 }, { t: "Start the shot straight away.", s: 28 }, { t: "Stop at twice the weight of the coffee.", s: 5 }] },
];
