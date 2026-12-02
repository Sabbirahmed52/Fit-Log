"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import WORKOUTS from "../../../../public/fitlog.json";

export default function WorkoutDetailsPage() {
  const params = useParams();
  const id = Number(params.id);

  const workout = WORKOUTS.find((item) => item.id === id);

  const [addedToPlan, setAddedToPlan] = useState(false);
  const [savedForLater, setSavedForLater] = useState(false);

  // Check if this workout is already in Plan or Saved
  useEffect(() => {
    const timer = setTimeout(() => {
      const planText = localStorage.getItem("fitlog_plan") || "";
      const savedText = localStorage.getItem("fitlog_saved") || "";

      const planIds = planText ? planText.split(",") : [];
      const savedIds = savedText ? savedText.split(",") : [];

      setAddedToPlan(planIds.includes(String(id)));
      setSavedForLater(savedIds.includes(String(id)));
    }, 0);

    return () => clearTimeout(timer);
  }, [id]);

  if (!workout) {
    return (
      <main className="min-h-screen bg-[#111312] text-white flex flex-col items-center justify-center px-6">
        <h1 className="text-2xl font-bold mb-4">Workout not found</h1>
        <Link
          href="/Workout-Library"
          className="bg-[#ccff00] text-black font-semibold px-5 py-2.5 rounded-lg"
        >
          Back to Workout Library
        </Link>
      </main>
    );
  }

  // Add workout ID to localStorage ("1,2,3")
  const handleAddToPlan = () => {
    const planText = localStorage.getItem("fitlog_plan") || "";
    const planIds = planText ? planText.split(",") : [];

    if (planIds.includes(String(workout.id))) return;
    if (planIds.length >= 5) {
      alert("You can only add up to 5 workouts to today's plan!");
      return;
    }

    const updatedIds = [...planIds, String(workout.id)];
    localStorage.setItem("fitlog_plan", updatedIds.join(","));
    setAddedToPlan(true);
    window.dispatchEvent(new Event("fitlog-updated"));
  };

  // Save or unsave workout ID in localStorage
  const handleSaveForLater = () => {
    const savedText = localStorage.getItem("fitlog_saved") || "";
    const savedIds = savedText ? savedText.split(",") : [];
    const exists = savedIds.includes(String(workout.id));

    const updatedIds = exists
      ? savedIds.filter((item) => item !== String(workout.id))
      : [...savedIds, String(workout.id)];

    localStorage.setItem("fitlog_saved", updatedIds.join(","));
    setSavedForLater(!exists);
    window.dispatchEvent(new Event("fitlog-updated"));
  };

  const stats = [
    { label: "EQUIPMENT", value: workout.equipment },
    { label: "DIFFICULTY", value: workout.difficulty },
    { label: "SETS", value: workout.sets },
    { label: "REPS", value: workout.reps },
    { label: "DURATION", value: `${workout.duration} min` },
    { label: "CALORIES", value: `${workout.caloriesBurned} kcal` },
    { label: "RATING", value: workout.rating },
  ];

  return (
    <main className="min-h-screen bg-[#111312] text-white px-6 md:px-12 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="w-full h-[420px] sm:h-[520px] rounded-2xl overflow-hidden bg-[#1b2024] border border-white/10">
          <Image
            src={workout.image}
            alt={workout.name}
            width={600}
            height={520}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
              {workout.name}
            </h1>
            <p className="text-gray-400 text-sm md:text-base mt-2 leading-relaxed">
              {workout.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {workout.muscleGroups.map((muscle) => (
              <span
                key={muscle}
                className="bg-[#ccff00] text-black text-xs font-bold px-3.5 py-1 rounded-full"
              >
                {muscle}
              </span>
            ))}
          </div>

          <div className="bg-[#181c1f] border border-white/5 rounded-xl divide-y divide-white/5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between px-5 py-3.5 text-sm"
              >
                <span className="text-gray-400 text-xs font-semibold tracking-wider uppercase">
                  {stat.label}
                </span>
                <span className="text-white font-medium">{stat.value}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
              INSTRUCTIONS
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-300 leading-relaxed">
              {workout.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <button
              onClick={handleAddToPlan}
              className="flex items-center gap-2 bg-[#ccff00] text-black font-bold text-sm px-6 py-3 rounded-lg hover:brightness-110 transition cursor-pointer"
            >
              <span>📅</span>
              <span>{addedToPlan ? "Added to plan ✓" : "Add to today's plan"}</span>
            </button>

            <button
              onClick={handleSaveForLater}
              className={`flex items-center gap-2 border text-sm font-semibold px-6 py-3 rounded-lg transition cursor-pointer ${
                savedForLater
                  ? "border-[#ccff00] text-[#ccff00] bg-[#ccff00]/10"
                  : "border-white/15 text-gray-200 hover:border-white/40"
              }`}
            >
              <span>🔖</span>
              <span>{savedForLater ? "Saved ✓" : "Save for later"}</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}