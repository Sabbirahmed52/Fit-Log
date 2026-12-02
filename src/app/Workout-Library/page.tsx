"use client";

import React, { useState } from "react";
import Link from "next/link";
import WORKOUTS from "../../../public/fitlog.json";

const MUSCLE_FILTERS = ["ALL", "Chest", "Back", "Legs", "Shoulders", "Arms", "Core"];

export default function WorkoutLibraryPage() {
  const [search, setSearch] = useState("");
  const [selectedMuscle, setSelectedMuscle] = useState("ALL");

  const filteredWorkouts = WORKOUTS.filter((workout) => {
    const matchesMuscle =
      selectedMuscle === "ALL" ||
      workout.muscleGroups.some(
        (m) => m.toLowerCase() === selectedMuscle.toLowerCase()
      );
    const matchesSearch = workout.name
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesMuscle && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#111312] text-white px-8 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-wide">
              Workout Library
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Browse all exercises, inspect form instructions, and build your plan.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search workouts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#20272e] border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#ccff00] w-full md:w-64"
          />
        </div>

        {/* Muscle Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {MUSCLE_FILTERS.map((muscle) => (
            <button
              key={muscle}
              onClick={() => setSelectedMuscle(muscle)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase transition ${
                selectedMuscle === muscle
                  ? "bg-[#ccff00] text-black"
                  : "bg-[#20272e] text-gray-300 hover:text-white"
              }`}
            >
              {muscle}
            </button>
          ))}
        </div>

        {/* 3-Column Workout Grid */}
        {filteredWorkouts.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            No workouts match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredWorkouts.map((workout) => (
              <div
                key={workout.id}
                className="bg-[#1E252B] rounded-xl overflow-hidden border border-gray-700 hover:border-[#ccff00] transition duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  <div className="h-[220px] overflow-hidden">
                    <img
                      src={workout.image}
                      alt={workout.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="flex justify-between mb-3">
                      <p className="text-[#ccff00] text-sm">
                        {workout.muscleGroups.join(" / ")}
                      </p>
                      <p className="text-yellow-400">★ {workout.rating}</p>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3">
                      {workout.name}
                    </h3>

                    <p className="text-gray-400 text-sm mb-5">
                      {workout.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 border-t border-gray-700 pt-4">
                      <div>
                        <p className="text-gray-500 text-xs">Difficulty</p>
                        <p className="text-white text-sm">{workout.difficulty}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Duration</p>
                        <p className="text-white text-sm">{workout.duration} min</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Calories</p>
                        <p className="text-white text-sm">
                          {workout.caloriesBurned} kcal
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">Sets / Reps</p>
                        <p className="text-white text-sm">
                          {workout.sets} × {workout.reps}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm mt-4">
                      Equipment: {workout.equipment}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <Link
                    href={`/Workouts/${workout.id}`}
                    className="block text-center w-full bg-[#ccff00] text-black font-bold py-3 rounded-md hover:brightness-110 transition"
                  >
                    View Workout
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}