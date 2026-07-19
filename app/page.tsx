import type { Metadata } from "next";
import BirthdayApp from "@/components/BirthdayApp";

export const metadata: Metadata = {
  title: "Happy Birthday | A luminous story",
  description:
    "A premium interactive birthday journey celebrating an extraordinary person.",
};

export default function Home() {
  return <BirthdayApp />;
}
