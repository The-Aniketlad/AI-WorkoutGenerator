import type { WorkoutInputs, GeneratedWorkout, EnhancedExercise } from "@/types/workout"
import { machineDatabase } from "./machine-data"

export function generateWorkoutPlan(inputs: WorkoutInputs): GeneratedWorkout {
  const { goal, equipment, time, level } = inputs

  // Base workout structure
  let warmup: string[] = []
  let mainWorkout: EnhancedExercise[] = []
  let cooldown: string[] = []
  let estimatedCalories = ""

  // Warmup (always 5 minutes)
  warmup = [
    "Jog in place (1 min) - Light bouncing motion to get heart rate up",
    "Arm circles (1 min) - 30 seconds forward, 30 seconds backward",
    "High knees (1 min) - Bring knees up toward chest alternately",
    "Butt kicks (1 min) - Kick heels toward glutes while jogging in place",
    "Jumping jacks (1 min) - Start slow and build up rhythm",
  ]

  // Cooldown (always 5 minutes)
  cooldown = [
    "Forward fold stretch (1 min) - Reach toward toes to stretch hamstrings",
    "Shoulder stretches (1 min) - Cross-body arm stretches",
    "Child's pose (1 min) - Kneel and reach arms forward, stretch back and shoulders",
    "Deep breathing (2 mins) - Slow, controlled breaths to lower heart rate",
  ]

  // Main workout based on inputs
  const mainWorkoutTime = time - 10 // Subtract warmup and cooldown

  if (goal === "weight-loss") {
    if (level === "beginner") {
      mainWorkout = [
        {
          exercise: "Squats",
          sets: "3 sets x 12 reps (45s rest)",
          description: "Keep chest up, push hips back like sitting in a chair, knees track over toes",
          targetedMuscles: ["Quadriceps", "Glutes", "Hamstrings"],
          primaryMuscle: "Quadriceps",
          difficulty: "beginner",
          benefits: ["weight-loss", "strength"],
          calories: 8,
          alternatives: ["Goblet Squats", "Wall Sits", "Chair Squats"],
          machine: equipment === "gym" ? machineDatabase["leg-press"] : undefined,
        },
        {
          exercise: equipment === "bodyweight" ? "Modified Push-ups" : "Push-ups",
          sets: "3 sets x 8 reps (45s rest)",
          description:
            equipment === "bodyweight"
              ? "Start on knees if needed, keep core tight and lower chest to ground slowly"
              : "Keep core tight, lower chest to ground slowly",
          targetedMuscles: ["Pectorals", "Triceps", "Anterior Deltoids"],
          primaryMuscle: "Pectorals",
          difficulty: "beginner",
          benefits: ["weight-loss", "strength"],
          calories: 6,
          alternatives: ["Incline Push-ups", "Wall Push-ups", "Knee Push-ups"],
          machine: equipment === "gym" ? machineDatabase["chest-press"] : undefined,
        },
        {
          exercise: "Jumping Jacks",
          sets: "3 sets x 30 seconds (30s rest)",
          description: "Land softly on balls of feet, maintain steady rhythm for cardio boost",
          targetedMuscles: ["Full Body", "Cardiovascular System"],
          primaryMuscle: "Cardiovascular System",
          difficulty: "beginner",
          benefits: ["weight-loss", "endurance"],
          calories: 10,
          alternatives: ["High Knees", "Butt Kicks", "Step Touch"],
        },
        {
          exercise: "Plank Hold",
          sets: "3 sets x 20 seconds (30s rest)",
          description: "Maintain straight line from head to heels, engage core throughout",
          targetedMuscles: ["Core", "Shoulders", "Glutes"],
          primaryMuscle: "Core",
          difficulty: "beginner",
          benefits: ["strength", "endurance"],
          calories: 3,
          alternatives: ["Knee Plank", "Wall Plank", "Incline Plank"],
        },
        {
          exercise: "Mountain Climbers",
          sets: "3 sets x 20 total (30s rest)",
          description: "Alternate bringing knees to chest in plank position, keep hips level",
          targetedMuscles: ["Core", "Shoulders", "Hip Flexors"],
          primaryMuscle: "Core",
          difficulty: "beginner",
          benefits: ["weight-loss", "endurance"],
          calories: 8,
          alternatives: ["Marching Plank", "Standing Mountain Climbers", "Knee to Elbow"],
        },
        {
          exercise: "Glute Bridges",
          sets: "3 sets x 15 reps (30s rest)",
          description: "Squeeze glutes at top, keep core engaged throughout movement",
          targetedMuscles: ["Glutes", "Hamstrings", "Core"],
          primaryMuscle: "Glutes",
          difficulty: "beginner",
          benefits: ["strength", "muscle-gain"],
          calories: 5,
          alternatives: ["Single-leg Glute Bridge", "Hip Thrusts", "Clamshells"],
        },
      ]
      estimatedCalories = "180-220 kcal"
    }
  }

  // Default fallback
  if (mainWorkout.length === 0) {
    mainWorkout = [
      {
        exercise: "Squats",
        sets: "3 sets x 15 reps (45s rest)",
        description: "Keep chest up, push hips back, full range of motion",
        targetedMuscles: ["Quadriceps", "Glutes", "Hamstrings"],
        primaryMuscle: "Quadriceps",
        difficulty: "beginner",
        benefits: ["strength", "muscle-gain"],
        calories: 10,
        alternatives: ["Goblet Squats", "Wall Sits"],
        machine: equipment === "gym" ? machineDatabase["leg-press"] : undefined,
      },
      {
        exercise: "Push-ups",
        sets: "3 sets x 10 reps (45s rest)",
        description: "Keep core tight, lower chest to ground slowly",
        targetedMuscles: ["Pectorals", "Triceps", "Anterior Deltoids"],
        primaryMuscle: "Pectorals",
        difficulty: "beginner",
        benefits: ["strength", "muscle-gain"],
        calories: 8,
        alternatives: ["Incline Push-ups", "Knee Push-ups"],
        machine: equipment === "gym" ? machineDatabase["chest-press"] : undefined,
      },
      {
        exercise: "Lunges",
        sets: "3 sets x 12 each leg (45s rest)",
        description: "Step forward, lower back knee toward ground, alternate legs",
        targetedMuscles: ["Quadriceps", "Glutes", "Hamstrings"],
        primaryMuscle: "Quadriceps",
        difficulty: "intermediate",
        benefits: ["strength", "muscle-gain"],
        calories: 9,
        alternatives: ["Reverse Lunges", "Static Lunges"],
      },
      {
        exercise: "Plank Hold",
        sets: "3 sets x 30 seconds (30s rest)",
        description: "Maintain straight line from head to heels",
        targetedMuscles: ["Core", "Shoulders", "Glutes"],
        primaryMuscle: "Core",
        difficulty: "beginner",
        benefits: ["strength", "endurance"],
        calories: 4,
        alternatives: ["Knee Plank", "Side Plank"],
      },
      {
        exercise: "Jumping Jacks",
        sets: "3 sets x 30 seconds (30s rest)",
        description: "Land softly, maintain steady rhythm",
        targetedMuscles: ["Full Body", "Cardiovascular System"],
        primaryMuscle: "Cardiovascular System",
        difficulty: "beginner",
        benefits: ["weight-loss", "endurance"],
        calories: 10,
        alternatives: ["High Knees", "Step Touch"],
      },
    ]
    estimatedCalories = "180-220 kcal"
  }

  const machinesUsed = mainWorkout.filter((ex) => ex.machine).length
  const primaryMuscles = [...new Set(mainWorkout.map((ex) => ex.primaryMuscle))]

  return {
    warmup,
    mainWorkout,
    cooldown,
    estimatedCalories,
    goal,
    duration: time,
    level,
    equipment,
    totalMachinesUsed: machinesUsed,
    primaryMuscleGroups: primaryMuscles,
  }
}
