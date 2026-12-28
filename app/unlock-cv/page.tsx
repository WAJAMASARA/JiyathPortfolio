import type { Metadata } from "next";
import SpatialBackground from "@/components/layout/SpatialBackground";
import SlidingPuzzleGame from "@/components/puzzle/SlidingPuzzleGame";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Unlock CV | Jiyath Amasara",
  description:
    "Solve a quick 3x3 sliding puzzle to unlock a short-lived, server-verified download of Jiyath Amasara's CV.",
};

export default function UnlockCvPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#05070d]">
      <SpatialBackground />

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-16 pt-28 sm:px-6">
        <SlidingPuzzleGame />
      </main>

      <Footer />
    </div>
  );
}
