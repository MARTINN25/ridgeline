import { Hero } from "@/components/home/hero";
import { Tuesday } from "@/components/home/tuesday";
import { GuidesTiles, QuizBand, ReviewsScroll, Rhythm, TasteTape } from "@/components/home/rest";

export default function Home() {
  return (<><Hero /><TasteTape /><Tuesday /><QuizBand /><Rhythm /><ReviewsScroll /><GuidesTiles /></>);
}
