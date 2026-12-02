
import React from 'react';
import WorkoutCard from '../shared/WorkoutCard';
import workoutData from '../../../public/fitlog.json';

const Workout = () => {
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