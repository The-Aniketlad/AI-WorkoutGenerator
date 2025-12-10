"use client"

import { useState } from "react"
import { WorkoutForm } from "@/components/workout-form"
import { WorkoutPlan } from "@/components/workout-plan"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { WorkoutInputs, GeneratedWorkout } from "@/types/workout"
import { generateWorkoutPlan } from "@/lib/workout-generator"

export default function GeneratePage() {
  const [workoutPlan, setWorkoutPlan] = useState<GeneratedWorkout | null>(null)

  const handleGenerateWorkout = (inputs: WorkoutInputs) => {
    const plan = generateWorkoutPlan(inputs)
    setWorkoutPlan(plan)
  }

  const handleReset = () => {
    setWorkoutPlan(null)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-4">Generate Your Workout</h1>
        <p className="text-lg text-muted-foreground">
          Tell us about your fitness goals and we'll create a personalized plan
        </p>
      </div>

      {!workoutPlan ? (
        <Card>
          <CardHeader>
            <CardTitle>Workout Preferences</CardTitle>
            <CardDescription>Customize your workout based on your goals and available time</CardDescription>
          </CardHeader>
          <CardContent>
            <WorkoutForm onSubmit={handleGenerateWorkout} />
          </CardContent>
        </Card>
      ) : (
        <WorkoutPlan workout={workoutPlan} onReset={handleReset} />
      )}
    </div>
  )
}
