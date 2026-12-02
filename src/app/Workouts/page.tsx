import WorkoutCard from "@/components/shared/WorkoutCard";
import workouts from "../../../public/fitlog.json";

const Workout = () => {
  return (
    <section className="container mx-auto my-[70px] px-6">
      <h2 className="text-4xl font-bold text-white mb-8">Workouts</h2>
      <WorkoutCard workoutData={workouts} />
    </section>
  );
};

export default Workout;