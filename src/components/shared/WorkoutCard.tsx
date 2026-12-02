
import React from 'react';

interface WorkoutType {
  id: number;
  name: string;
  image: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: string;
  duration: number;
  caloriesBurned: number;
  sets: number;
  reps: string;
  rating: number;
  description: string;
  instructions: string[];
}

interface WorkoutCardProps {
  workoutData: WorkoutType[];
}

const WorkoutCard = ({ workoutData }: WorkoutCardProps) => {

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7'>

      {workoutData.map((workout) => {

        return (
          <div
            key={workout.id}
            className='bg-[#1E252B] rounded-xl overflow-hidden border border-gray-700 hover:border-lime-400 transition duration-300'
          >

            {/* Image */}
            <div className='h-[220px] overflow-hidden'>
              <img
                src={workout.image}
                alt={workout.name}
                className='w-full h-full object-cover'
              />
            </div>

            {/* Card Content */}
            <div className='p-5'>

              <div className='flex justify-between mb-3'>
                <p className='text-lime-400 text-sm'>
                  {workout.muscleGroups.join(' / ')}
                </p>

                <p className='text-yellow-400'>
                  ★ {workout.rating}
                </p>
              </div>

              <h3 className='text-xl font-bold text-white mb-3'>
                {workout.name}
              </h3>

              <p className='text-gray-400 text-sm mb-5'>
                {workout.description}
              </p>

              <div className='grid grid-cols-2 gap-4 border-t border-gray-700 pt-4'>

                <div>
                  <p className='text-gray-500 text-xs'>Difficulty</p>
                  <p className='text-white text-sm'>
                    {workout.difficulty}
                  </p>
                </div>

                <div>
                  <p className='text-gray-500 text-xs'>Duration</p>
                  <p className='text-white text-sm'>
                    {workout.duration} min
                  </p>
                </div>

                <div>
                  <p className='text-gray-500 text-xs'>Calories</p>
                  <p className='text-white text-sm'>
                    {workout.caloriesBurned} kcal
                  </p>
                </div>

                <div>
                  <p className='text-gray-500 text-xs'>Sets / Reps</p>
                  <p className='text-white text-sm'>
                    {workout.sets} × {workout.reps}
                  </p>
                </div>

              </div>

              <p className='text-gray-300 text-sm mt-4'>
                Equipment: {workout.equipment}
              </p>

              <button className='w-full bg-lime-400 text-black font-bold py-3 mt-5 rounded-md hover:bg-lime-300'>
                View Workout
              </button>

            </div>
          </div>
        );
      })}

    </div>
  );
};

export default WorkoutCard;
