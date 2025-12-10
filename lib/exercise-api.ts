// ExerciseDB API integration
// Note: In production, you would need to add RAPIDAPI_KEY to your environment variables

interface Exercise {
  id: string
  name: string
  gifUrl: string
  target: string
  bodyPart: string
  equipment: string
  instructions: string[]
}

interface ExerciseSearchResult {
  id: string
  name: string
  gifUrl: string
  target: string
  bodyPart: string
  equipment: string
}

// Mock exercise data for demo purposes (in production, this would come from the API)
const mockExercises: Record<string, Exercise> = {
  squats: {
    id: "1",
    name: "Squats",
    gifUrl: "/person-doing-squats-exercise.jpg",
    target: "quadriceps",
    bodyPart: "upper legs",
    equipment: "body weight",
    instructions: [
      "Stand with feet shoulder-width apart",
      "Lower your body as if sitting back into a chair",
      "Keep your chest up and knees behind toes",
      "Push through heels to return to starting position",
    ],
  },
  "push-ups": {
    id: "2",
    name: "Push-ups",
    gifUrl: "/person-doing-push-ups-exercise.jpg",
    target: "pectorals",
    bodyPart: "chest",
    equipment: "body weight",
    instructions: [
      "Start in plank position with hands shoulder-width apart",
      "Lower your chest toward the ground",
      "Keep your body in a straight line",
      "Push back up to starting position",
    ],
  },
  "jumping-jacks": {
    id: "3",
    name: "Jumping Jacks",
    gifUrl: "/jumping-jacks.png",
    target: "cardiovascular system",
    bodyPart: "cardio",
    equipment: "body weight",
    instructions: [
      "Stand with feet together and arms at sides",
      "Jump while spreading legs shoulder-width apart",
      "Simultaneously raise arms overhead",
      "Jump back to starting position",
    ],
  },
  plank: {
    id: "4",
    name: "Plank",
    gifUrl: "/plank-exercise.png",
    target: "abs",
    bodyPart: "waist",
    equipment: "body weight",
    instructions: [
      "Start in push-up position",
      "Lower to forearms, keeping body straight",
      "Engage core and hold position",
      "Keep hips level and breathe normally",
    ],
  },
  "mountain-climbers": {
    id: "5",
    name: "Mountain Climbers",
    gifUrl: "/person-doing-mountain-climbers-exercise.jpg",
    target: "abs",
    bodyPart: "cardio",
    equipment: "body weight",
    instructions: [
      "Start in plank position",
      "Bring right knee toward chest",
      "Quickly switch legs, bringing left knee forward",
      "Continue alternating at a rapid pace",
    ],
  },
  "glute-bridges": {
    id: "6",
    name: "Glute Bridges",
    gifUrl: "/person-doing-glute-bridge-exercise.jpg",
    target: "glutes",
    bodyPart: "upper legs",
    equipment: "body weight",
    instructions: [
      "Lie on back with knees bent, feet flat on floor",
      "Squeeze glutes and lift hips up",
      "Form straight line from knees to shoulders",
      "Lower back down with control",
    ],
  },
  lunges: {
    id: "7",
    name: "Lunges",
    gifUrl: "/lunges-exercise.png",
    target: "quadriceps",
    bodyPart: "upper legs",
    equipment: "body weight",
    instructions: [
      "Stand with feet hip-width apart",
      "Step forward with one leg",
      "Lower hips until both knees are at 90 degrees",
      "Push back to starting position and repeat",
    ],
  },
  burpees: {
    id: "8",
    name: "Burpees",
    gifUrl: "/burpee-exercise.png",
    target: "cardiovascular system",
    bodyPart: "cardio",
    equipment: "body weight",
    instructions: [
      "Start standing, then squat down",
      "Place hands on floor and jump feet back to plank",
      "Do a push-up, then jump feet back to squat",
      "Jump up with arms overhead",
    ],
  },
}

export async function searchExerciseByName(exerciseName: string): Promise<Exercise | null> {
  // Normalize exercise name for lookup
  const normalizedName = exerciseName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, "-")
    .replace(/modified\s+/, "")
    .replace(/\s+hold$/, "")

  // Check for common variations
  const variations: Record<string, string> = {
    "push-ups": "push-ups",
    "modified-push-ups": "push-ups",
    pushups: "push-ups",
    "jumping-jacks": "jumping-jacks",
    "plank-hold": "plank",
    "mountain-climbers": "mountain-climbers",
    "glute-bridges": "glute-bridges",
    "single-leg-glute-bridges": "glute-bridges",
  }

  const lookupKey = variations[normalizedName] || normalizedName

  // In production, this would make an API call to ExerciseDB
  // const response = await fetch(`https://exercisedb.p.rapidapi.com/exercises/name/${exerciseName}`, {
  //   headers: {
  //     'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
  //     'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com'
  //   }
  // });

  // For demo, return mock data
  return mockExercises[lookupKey] || null
}

export async function getExercisesByBodyPart(bodyPart: string): Promise<ExerciseSearchResult[]> {
  // In production, this would make an API call
  // For demo, return filtered mock data
  const exercises = Object.values(mockExercises).filter((exercise) => exercise.bodyPart === bodyPart)

  return exercises.map((exercise) => ({
    id: exercise.id,
    name: exercise.name,
    gifUrl: exercise.gifUrl,
    target: exercise.target,
    bodyPart: exercise.bodyPart,
    equipment: exercise.equipment,
  }))
}

export async function getExercisesByEquipment(equipment: string): Promise<ExerciseSearchResult[]> {
  // In production, this would make an API call
  // For demo, return filtered mock data
  const exercises = Object.values(mockExercises).filter((exercise) => exercise.equipment === equipment)

  return exercises.map((exercise) => ({
    id: exercise.id,
    name: exercise.name,
    gifUrl: exercise.gifUrl,
    target: exercise.target,
    bodyPart: exercise.bodyPart,
    equipment: exercise.equipment,
  }))
}
