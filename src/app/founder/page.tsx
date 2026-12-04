import type { Metadata } from "next";
import { FounderSection } from "@/components/founder/FounderSection";

export const metadata: Metadata = {
  title: "The Founder — R.K. Padmaja Rathore | TARA ARANYA",
  description:
    "A life devoted to nature, people and India's living traditions — R.K. Padmaja Rathore, Founder of Tara Aranya in Jawai, Rajasthan.",
};

export default function FounderPage() {
  return (
    <main>
      <FounderSection />
    </main>
  );
}
