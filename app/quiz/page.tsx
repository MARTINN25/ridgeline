import type { Metadata } from "next";
import { QuizFlow } from "@/components/quiz";

export const metadata: Metadata = { title: "Find your coffee", description: "Four questions, three coffees that fit you." };
export default function Page() { return <QuizFlow />; }
