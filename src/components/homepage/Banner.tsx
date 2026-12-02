import React from 'react';
import Image from 'next/image';
const Banner = () => {
  return (
     <div className="flex items-center justify-between bg-[#14181e] px-10 py-16 rounded-xl">

      {/* Left Side - Banner Content */}
      <div className="max-w-xl">

        <p className="text-[#ccff00] text-sm font-bold mb-4">
          WORKOUT LIBRARY
        </p>

        <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-5">
          TRAIN WITH INTENT.
          <br />
          LOG EVERY SET.
        </h1>

        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-7">
          FitLog is a dark, no-nonsense gym companion:
          pick a lift, lock it into todays plan, and
          watch the weeks work add up.
        </p>

        <button className="bg-[#ccff00] text-black font-bold text-sm px-6 py-3 hover:bg-white transition">
          BROWSE WORKOUTS
        </button>

      </div>

      {/* Right Side - Banner Image */}
      <div className="flex justify-end">
        <Image
          src="/images/banner.png"
          alt="FitLog Workout"
          width={400}
          height={400}
          className="object-contain"
        />
      </div>

    </div>
  );
};

export default Banner;