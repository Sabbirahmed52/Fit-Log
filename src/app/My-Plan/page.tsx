"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import WORKOUTS from "../../../public/fitlog.json";

export default function MyPlanPage() {
  const [planIds, setPlanIds] = useState<string[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const planText = localStorage.getItem("fitlog_plan") || "";
      const savedText = localStorage.getItem("fitlog_saved") || "";

      setPlanIds(planText ? planText.split(",") : []);
      setSavedIds(savedText ? savedText.split(",") : []);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const planWorkouts = WORKOUTS.filter((w) => planIds.includes(String(w.id)));
  const savedWorkouts = WORKOUTS.filter((w) => savedIds.includes(String(w.id)));

  const removeFromPlan = (id: number) => {
    const updated = planIds.filter((item) => item !== String(id));
    setPlanIds(updated);
    localStorage.setItem("fitlog_plan", updated.join(","));
  };

  const removeFromSaved = (id: number) => {
    const updated = savedIds.filter((item) => item !== String(id));
    setSavedIds(updated);
    localStorage.setItem("fitlog_saved", updated.join(","));
  };

  return (
    <main className="min-h-screen bg-[#111312] text-white px-6 md:px-12 py-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Today's Plan */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-extrabold uppercase">Today&apos;s Plan</h1>
            <Link
              href="/Workout-Library"
              className="bg-[#ccff00] text-black text-xs font-bold px-4 py-2 rounded-lg"
            >
              + Add Workouts
            </Link>
          </div>

          {planWorkouts.length === 0 ? (
            <p className="text-gray-400 text-sm">No workouts in your plan yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {planWorkouts.map((workout) => (
                <div
                  key={workout.id}
                  className="bg-[#181c1f] border border-white/10 rounded-xl overflow-hidden"
                >
                  <Image
                    src={workout.image}
                    alt={workout.name}
                    width={400}
                    height={200}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 space-y-3">
                    <h2 className="text-lg font-bold uppercase">{workout.name}</h2>
                    <p className="text-xs text-gray-400">
                      {workout.sets} × {workout.reps} • {workout.duration} min •{" "}
                      {workout.caloriesBurned} kcal
                    </p>
                    <div className="flex gap-2 pt-2">
                      <Link
                        href={`/Workouts/${workout.id}`}
                        className="flex-1 text-center bg-[#ccff00] text-black text-xs font-bold py-2 rounded-lg"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => removeFromPlan(workout.id)}
                        className="px-3 py-2 border border-red-500/40 text-red-400 text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Saved Workouts */}
        <section className="space-y-6">
          <h2 className="text-2xl font-extrabold uppercase">Saved For Later</h2>

          {savedWorkouts.length === 0 ? (
            <p className="text-gray-400 text-sm">No saved workouts yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {savedWorkouts.map((workout) => (
                <div
                  key={workout.id}
                  className="bg-[#181c1f] border border-white/10 rounded-xl overflow-hidden"
                >
                  <Image
                    src={workout.image}
                    alt={workout.name}
                    width={400}
                    height={200}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5 space-y-3">
                    <h3 className="text-lg font-bold uppercase">{workout.name}</h3>
                    <div className="flex gap-2 pt-2">
                      <Link
                        href={`/Workouts/${workout.id}`}
                        className="flex-1 text-center bg-[#ccff00] text-black text-xs font-bold py-2 rounded-lg"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => removeFromSaved(workout.id)}
                        className="px-3 py-2 border border-red-500/40 text-red-400 text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}