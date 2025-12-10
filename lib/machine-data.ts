import type { MachineDatabase, MachineInfo } from "@/types/workout"

export const machineDatabase: MachineDatabase = {
  "lat-pulldown": {
    id: "lat-pulldown",
    name: "Lat Pulldown Machine",
    type: "machine",
    targetedMuscles: ["Latissimus Dorsi", "Biceps", "Rhomboids", "Middle Trapezius"],
    primaryMuscle: "Latissimus Dorsi",
    difficulty: "beginner",
    benefits: ["muscle-gain", "strength"],
    imageUrl: "/lat-pulldown-machine.jpg",
    videoUrl: "/videos/lat-pulldown-demo.mp4",
    gifUrl: "/lat-pulldown-exercise-gif.jpg",
    instructions: [
      "Sit on the lat pulldown machine with your thighs secured under the pads",
      "Grip the bar with a wide overhand grip, hands wider than shoulder-width",
      "Pull the bar down to your upper chest while leaning slightly back",
      "Squeeze your shoulder blades together at the bottom",
      "Slowly return the bar to the starting position with control",
    ],
    alternatives: ["Pull-ups", "Assisted Pull-ups", "Resistance Band Lat Pulldowns"],
    safetyTips: [
      "Keep your core engaged throughout the movement",
      "Avoid pulling the bar behind your neck",
      "Control the weight on both the pulling and releasing phases",
    ],
  },
  "leg-press": {
    id: "leg-press",
    name: "Leg Press Machine",
    type: "machine",
    targetedMuscles: ["Quadriceps", "Glutes", "Hamstrings", "Calves"],
    primaryMuscle: "Quadriceps",
    difficulty: "beginner",
    benefits: ["muscle-gain", "strength"],
    imageUrl: "/leg-press-machine.jpg",
    videoUrl: "/videos/leg-press-demo.mp4",
    gifUrl: "/leg-press-exercise-gif.jpg",
    instructions: [
      "Sit on the leg press machine with your back flat against the pad",
      "Place your feet on the platform shoulder-width apart",
      "Lower the weight by bending your knees to about 90 degrees",
      "Press through your heels to return to the starting position",
      "Keep your knees aligned with your toes throughout the movement",
    ],
    alternatives: ["Squats", "Goblet Squats", "Bulgarian Split Squats"],
    safetyTips: [
      "Never lock your knees completely at the top",
      "Keep your lower back pressed against the pad",
      "Ensure full range of motion without compromising form",
    ],
  },
  "chest-press": {
    id: "chest-press",
    name: "Chest Press Machine",
    type: "machine",
    targetedMuscles: ["Pectorals", "Anterior Deltoids", "Triceps"],
    primaryMuscle: "Pectorals",
    difficulty: "beginner",
    benefits: ["muscle-gain", "strength"],
    imageUrl: "/chest-press-machine.jpg",
    videoUrl: "/videos/chest-press-demo.mp4",
    gifUrl: "/chest-press-exercise-gif.jpg",
    instructions: [
      "Sit on the chest press machine with your back flat against the pad",
      "Grip the handles with your hands at chest level",
      "Press the handles forward until your arms are extended",
      "Slowly return to the starting position with control",
      "Keep your core engaged throughout the movement",
    ],
    alternatives: ["Push-ups", "Dumbbell Bench Press", "Resistance Band Chest Press"],
    safetyTips: [
      "Adjust the seat height so handles align with your chest",
      "Keep your wrists straight and strong",
      "Avoid locking your elbows completely",
    ],
  },
  treadmill: {
    id: "treadmill",
    name: "Treadmill",
    type: "cardio",
    targetedMuscles: ["Quadriceps", "Hamstrings", "Glutes", "Calves", "Core"],
    primaryMuscle: "Cardiovascular System",
    difficulty: "beginner",
    benefits: ["weight-loss", "endurance"],
    imageUrl: "/treadmill-machine.jpg",
    videoUrl: "/videos/treadmill-demo.mp4",
    gifUrl: "/treadmill-running-gif.jpg",
    instructions: [
      "Step onto the treadmill and hold the side rails",
      "Start with a slow walking pace to warm up",
      "Gradually increase speed as you feel comfortable",
      "Maintain good posture with your head up and shoulders back",
      "Use the emergency stop clip for safety",
    ],
    alternatives: ["Running outdoors", "Stationary bike", "Elliptical machine"],
    safetyTips: [
      "Always use the safety clip attached to your clothing",
      "Start slowly and gradually increase intensity",
      "Stay hydrated during longer sessions",
    ],
  },
  "rowing-machine": {
    id: "rowing-machine",
    name: "Rowing Machine",
    type: "cardio",
    targetedMuscles: ["Latissimus Dorsi", "Rhomboids", "Biceps", "Quadriceps", "Glutes", "Core"],
    primaryMuscle: "Full Body",
    difficulty: "intermediate",
    benefits: ["weight-loss", "endurance", "strength"],
    imageUrl: "/rowing-machine.jpg",
    videoUrl: "/videos/rowing-demo.mp4",
    gifUrl: "/rowing-exercise-gif.jpg",
    instructions: [
      "Sit on the rowing machine with your feet secured in the footrests",
      "Grab the handle with both hands using an overhand grip",
      "Start with your knees bent and lean slightly forward",
      "Push with your legs first, then lean back and pull the handle to your chest",
      "Reverse the motion: extend arms, lean forward, then bend knees",
    ],
    alternatives: ["Bent-over rows", "Resistance band rows", "Swimming"],
    safetyTips: [
      "Keep your back straight throughout the movement",
      "Use your legs to initiate the movement, not your back",
      "Maintain a smooth, controlled rhythm",
    ],
  },
}

export function getMachineById(id: string): MachineInfo | undefined {
  return machineDatabase[id]
}

export function getMachinesByType(type: MachineInfo["type"]): MachineInfo[] {
  return Object.values(machineDatabase).filter((machine) => machine.type === type)
}

export function getMachinesByMuscle(muscle: string): MachineInfo[] {
  return Object.values(machineDatabase).filter(
    (machine) => machine.targetedMuscles.includes(muscle) || machine.primaryMuscle === muscle,
  )
}

export function getMachinesByBenefit(benefit: MachineInfo["benefits"][0]): MachineInfo[] {
  return Object.values(machineDatabase).filter((machine) => machine.benefits.includes(benefit))
}

export async function getMachineWithEnhancedData(id: string) {
  const machine = getMachineById(id)
  if (!machine) return null

  try {
    const { getEnhancedMachineInfo } = await import("./machine-api")
    const enhancedData = await getEnhancedMachineInfo(id, machine.name)
    return { ...machine, enhanced: enhancedData }
  } catch (error) {
    console.error("Failed to get enhanced machine data:", error)
    return machine
  }
}
