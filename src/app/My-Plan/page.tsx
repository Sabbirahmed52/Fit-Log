"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import WORKOUTS from "../../../public/fitlog.json";

export default function MyPlanPage() {
  const searchParams = useSearchParams();

  
  const planFromUrl = searchParams.get("plan");
  const savedFromUrl = searchParams.get("saved");

  // Find those workouts in fitlog.json
  const initialPlan = planFromUrl
    ? WORKOUTS.filter((w) => planFromUrl.split(",").includes(String(w.id)))
    : [];

  const initialSaved = savedFromUrl
    ? WORKOUTS.filter((w) => savedFromUrl.split(",").includes(String(w.id)))
    : [];

  const [plan, setPlan] = useState(initialPlan);
  const [saved, setSaved] = useState(initialSaved);
  const [tab, setTab] = useState("plan");
  const [sortBy, setSortBy] = useState("default");

  // Calculate total minutes and calories
  const totalMinutes = plan.reduce((total, item) => total + item.duration, 0);
  const totalCalories = plan.reduce((total, item) => total + item.caloriesBurned, 0);

  
  const listToShow = tab === "plan" ? plan : saved;

  
  const sortedList = [...listToShow].sort((a, b) => {
    if (sortBy === "duration") return b.duration - a.duration;
    if (sortBy === "calories") return b.caloriesBurned - a.caloriesBurned;
    return 0;
  });

  
  const handleRemove = (id: number) => {
    if (tab === "plan") {
      setPlan(plan.filter((item) => item.id !== id));
    } else {
      setSaved(saved.filter((item) => item.id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-[#111312] text-white px-6 md:px-12 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase">
            MY PLAN
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Cap of five lifts for today. Finish them, then load more.
          </p>
        </div>

        {/* 3 Stats Boxes */}
        <div className="bg-[#181c1f] border border-white/10 rounded-2xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <div className="p-6">
            <p className="text-gray-400 text-xs mb-2">Exercises</p>
            <p className="text-3xl font-extrabold text-[#ccff00]">
              {plan.length}
            </p>
          </div>

          <div className="p-6">
            <p className="text-gray-400 text-xs mb-2">Minutes</p>
            <p className="text-3xl font-extrabold text-white">{totalMinutes}</p>
          </div>

          <div className="p-6">
            <p className="text-gray-400 text-xs mb-2">Calories</p>
            <p className="text-3xl font-extrabold text-white">
              {totalCalories}
            </p>
          </div>
        </div>

        {/* Tabs & Sort Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex bg-[#181c1f] border border-white/10 rounded-lg p-1">
            <button
              onClick={() => setTab("plan")}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold ${
                tab === "plan" ? "bg-[#242a30] text-white" : "text-gray-400"
              }`}
            >
              Today&apos;s Plan
            </button>

            <button
              onClick={() => setTab("saved")}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold ${
                tab === "saved" ? "bg-[#242a30] text-white" : "text-gray-400"
              }`}
            >
              Saved
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400">Sort By</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#181c1f] border border-white/10 text-white text-xs rounded-lg px-3.5 py-2"
            >
              <option value="default">Default</option>
              <option value="duration">Duration</option>
              <option value="calories">Calories</option>
            </select>
          </div>
        </div>

        {/* Empty Box OR Workout List */}
        {sortedList.length === 0 ? (
          <div className="border border-dashed border-white/10 rounded-2xl py-20 px-6 flex flex-col items-center justify-center text-center">
            <h2 className="text-lg font-extrabold uppercase text-white">
              NOTHING HERE YET
            </h2>
            <p className="text-gray-400 text-xs mt-1.5 max-w-sm">
              Browse the library and add a lift to get today moving.
            </p>
            <Link
              href="/Workout-Library"
              className="mt-5 bg-[#ccff00] text-black text-xs font-bold px-5 py-2.5 rounded-lg hover:brightness-110 transition"
            >
              Go to workouts
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedList.map((item) => (
              <div
                key={item.id}
                className="bg-[#181c1f] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-xs text-[#ccff00] font-semibold">
                      {item.muscleGroups.join(" / ")}
                    </p>
                    <h3 className="text-base font-bold uppercase text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {item.sets} × {item.reps} • {item.duration} min •{" "}
                      {item.caloriesBurned} kcal
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-xs font-semibold text-red-400 border border-red-500/30 px-3.5 py-2 rounded-lg hover:bg-red-500/10"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}