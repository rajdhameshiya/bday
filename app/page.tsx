import type { Metadata } from "next";
import BirthdayApp from "@/components/BirthdayApp";

export const metadata: Metadata = {
  title: "Happy Birthday Manali",
  description: "To the beautiful person out there",
};

export default function Home() {
  return <BirthdayApp />;
}
