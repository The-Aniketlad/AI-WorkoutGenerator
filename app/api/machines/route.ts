import { type NextRequest, NextResponse } from "next/server"
import { getMachineById, getMachinesByType, getMachinesByMuscle, getMachinesByBenefit } from "@/lib/machine-data"
import { getEnhancedMachineInfo, searchMachineExercises } from "@/lib/machine-api"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  const type = searchParams.get("type")
  const muscle = searchParams.get("muscle")
  const benefit = searchParams.get("benefit")
  const search = searchParams.get("search")
  const enhanced = searchParams.get("enhanced") === "true"

  try {
    if (id) {
      const machine = getMachineById(id)
      if (!machine) {
        return NextResponse.json({ error: "Machine not found" }, { status: 404 })
      }

      if (enhanced) {
        const enhancedData = await getEnhancedMachineInfo(id, machine.name)
        return NextResponse.json({ ...machine, enhanced: enhancedData })
      }

      return NextResponse.json(machine)
    }

    if (search) {
      const exerciseData = await searchMachineExercises(search)
      return NextResponse.json(exerciseData)
    }

    if (type) {
      const machines = getMachinesByType(type as any)
      return NextResponse.json(machines)
    }

    if (muscle) {
      const machines = getMachinesByMuscle(muscle)
      return NextResponse.json(machines)
    }

    if (benefit) {
      const machines = getMachinesByBenefit(benefit as any)
      return NextResponse.json(machines)
    }

    // Return all machines if no specific query
    const { machineDatabase } = await import("@/lib/machine-data")
    return NextResponse.json(Object.values(machineDatabase))
  } catch (error) {
    console.error("Machine API error:", error)
    return NextResponse.json({ error: "Failed to fetch machine data" }, { status: 500 })
  }
}
