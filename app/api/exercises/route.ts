import { type NextRequest, NextResponse } from "next/server"
import { searchExerciseByName, getExercisesByBodyPart, getExercisesByEquipment } from "@/lib/exercise-api"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const name = searchParams.get("name")
  const bodyPart = searchParams.get("bodyPart")
  const equipment = searchParams.get("equipment")

  try {
    if (name) {
      const exercise = await searchExerciseByName(name)
      return NextResponse.json(exercise)
    }

    if (bodyPart) {
      const exercises = await getExercisesByBodyPart(bodyPart)
      return NextResponse.json(exercises)
    }

    if (equipment) {
      const exercises = await getExercisesByEquipment(equipment)
      return NextResponse.json(exercises)
    }

    return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
  } catch (error) {
    console.error("Exercise API error:", error)
    return NextResponse.json({ error: "Failed to fetch exercise data" }, { status: 500 })
  }
}
