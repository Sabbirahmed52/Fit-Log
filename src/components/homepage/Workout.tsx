
import React from 'react';
import WorkoutCard from '../shared/WorkoutCard';

const getWorkout = async () => {
  const res = await fetch('http://localhost:3000/fitlog.json');
  const data = await res.json();
  return data;
};

const Workout = async () => {
  const workoutData = await getWorkout();

  console.log(workoutData, "workoutdata");

  return (
    <section className='container mx-auto my-[70px]'>

      <h2 className='text-4xl font-bold text-white mb-8'>
        Workouts
      </h2>

      <WorkoutCard workoutData={workoutData} />

    </section>
  );
};

export default Workout;

