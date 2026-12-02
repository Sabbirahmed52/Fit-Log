Project Name
FitLog

Description
FitLog is a modern, dark-mode fitness tracking and workout planning web application designed to help users browse exercises, inspect detailed form instructions, and organize a focused daily workout routine.

Technologies Used

    Framework: Next.js (App Router)

    Language: TypeScript & React (useState, useEffect, useParams, useRouter, usePathname)

    Styling: Tailwind CSS (Custom dark theme #111312 with neon lime #CCFF00 accents)

    Data & Storage: Local JSON dataset (fitlog.json) and browser localStorage for client-side state persistence

    Optimization: Next.js <Link> for client-side routing and <Image> for optimized media rendering

Key Features

    Workout Library: Browse, search, and filter exercises with key metrics including sets, reps, duration, and estimated calories burned.

    Detailed Exercise Views: Dynamic workout pages (/Workouts/[id]) displaying target muscle groups, equipment requirements, difficulty ratings, and step-by-step form instructions.

    Daily Plan & Saved Lists: Add exercises to a focused daily workout plan or bookmark them to a "Saved for Later" list using persistent browser storage.

    Live Navigation Counters: Real-time Plan and Saved badges in the global navbar that automatically reflect updates across all routes.

    Plan Management: Dedicated /My-Plan dashboard to review scheduled exercises, track session totals, and remove completed or unwanted workouts.