"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [planCount, setPlanCount] = useState(0);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const updateCounts = () => {
      const planText = localStorage.getItem("fitlog_plan") || "";
      const savedText = localStorage.getItem("fitlog_saved") || "";

      const planList = planText ? planText.split(",") : [];
      const savedList = savedText ? savedText.split(",") : [];

      setPlanCount(planList.length);
      setSavedCount(savedList.length);
    };

    const timer = setTimeout(updateCounts, 0);
    window.addEventListener("fitlog-updated", updateCounts);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("fitlog-updated", updateCounts);
    };
  }, [pathname]);

  return (
    <nav className="flex items-center justify-between bg-[#20272e] px-8 py-4">
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/images/logo.png"
          alt="FitLog Logo"
          width={35}
          height={35}
        />
        <span className="text-white font-bold text-xl">FITLOG</span>
      </Link>

      <div className="flex items-center gap-8">
        <Link
          href="/Workout-Library"
          className={`font-semibold ${
            pathname === "/Workout-Library"
              ? "text-[#ccff00]"
              : "text-gray-300 hover:text-white"
          }`}
        >
          Workout
        </Link>

        <Link
          href="/My-Plan"
          className={`font-semibold ${
            pathname === "/My-Plan"
              ? "text-[#ccff00]"
              : "text-gray-300 hover:text-white"
          }`}
        >
          My Plan
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/My-Plan"
          className="bg-[#ccff00] text-black px-4 py-2 rounded-full font-semibold hover:brightness-110"
        >
          Plan {planCount}
        </Link>

        <Link
          href="/My-Plan"
          className="border border-[#ccff00] text-[#ccff00] px-4 py-2 rounded-full font-semibold hover:bg-[#ccff00]/10"
        >
          Saved {savedCount}
        </Link>
      </div>
    </nav>
  );
}