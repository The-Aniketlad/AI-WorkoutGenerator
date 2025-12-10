export interface WorkoutInputs {
  goal: string
  equipment: string
  time: number
  level: string
}

export interface MachineInfo {
  id: string
  name: string
  type: "machine" | "free-weight" | "bodyweight" | "cardio"
  targetedMuscles: string[]
  primaryMuscle: string
  difficulty: "beginner" | "intermediate" | "advanced"
  benefits: ("muscle-gain" | "weight-loss" | "endurance" | "strength")[]
  imageUrl?: string
  videoUrl?: string
  gifUrl?: string
  instructions: string[]
  alternatives: string[]
  safetyTips: string[]
}

export interface EnhancedExercise {
  exercise: string
  sets: string
  description: string
  machine?: MachineInfo
  targetedMuscles: string[]
  primaryMuscle: string
  difficulty: "beginner" | "intermediate" | "advanced"
  benefits: ("muscle-gain" | "weight-loss" | "endurance" | "strength")[]
  calories: number
  alternatives: string[]
}

export interface GeneratedWorkout {
  warmup: string[]
  mainWorkout: Array<EnhancedExercise>
  cooldown: string[]
  estimatedCalories: string
  goal?: string
  duration?: number
  level?: string
  equipment?: string
  totalMachinesUsed?: number
  primaryMuscleGroups?: string[]
}

export interface MachineDatabase {
  [key: string]: MachineInfo
}
