"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { EnhancedExerciseCard } from "@/components/enhanced-exercise-card"
import { Heart, Save, Loader2, Wrench, TrendingUp } from "lucide-react"
import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { searchExerciseByName } from "@/lib/exercise-api"
import type { GeneratedWorkout } from "@/types/workout"

interface Exercise {
  id: string
  name: string
  gifUrl: string
  target: string
  bodyPart: string
  equipment: string
  instructions: string[]
}

interface WorkoutPlanProps {
  workout: GeneratedWorkout
  onReset: () => void
}

export function WorkoutPlan({ workout, onReset }: WorkoutPlanProps) {
  const { user } = useAuth()
  const [isSaved, setIsSaved] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")
  const [exerciseData, setExerciseData] = useState<Record<string, Exercise>>({})
  const [loadingExercises, setLoadingExercises] = useState(true)

  useEffect(() => {
    // Load exercise data for main workout exercises
    const loadExerciseData = async () => {
      setLoadingExercises(true)
      const exercisePromises = workout.mainWorkout.map(async (exercise) => {
        const data = await searchExerciseByName(exercise.exercise)
        return { name: exercise.exercise, data }
      })

      const results = await Promise.all(exercisePromises)
      const exerciseMap: Record<string, Exercise> = {}

      results.forEach(({ name, data }) => {
        if (data) {
          exerciseMap[name] = data
        }
      })

      setExerciseData(exerciseMap)
      setLoadingExercises(false)
    }

    loadExerciseData()
  }, [workout.mainWorkout])

  const handleSaveWorkout = () => {
    if (!user) {
      setSaveMessage("Please log in to save workouts")
      setTimeout(() => setSaveMessage(""), 3000)
      return
    }

    // Create a saved workout object
    const savedWorkout = {
      id: Date.now().toString(),
      title: `${workout.goal?.charAt(0).toUpperCase() + workout.goal?.slice(1) || "Custom"} Workout`,
      goal: workout.goal || "general",
      duration: workout.duration || 30,
      level: workout.level || "beginner",
      equipment: workout.equipment || "bodyweight",
      workout: workout,
      savedDate: new Date().toISOString(),
      userId: user.id,
    }

    // Get existing saved workouts
    const existingSaved = JSON.parse(localStorage.getItem("fitgen_saved_workouts") || "[]")

    // Add new workout
    existingSaved.push(savedWorkout)
    localStorage.setItem("fitgen_saved_workouts", JSON.stringify(existingSaved))

    setIsSaved(true)
    setSaveMessage("Workout saved successfully!")
    setTimeout(() => setSaveMessage(""), 3000)
  }

  const workoutStats = {
    totalMachines: workout.totalMachinesUsed || 0,
    primaryMuscles: workout.primaryMuscleGroups || [],
    totalCalories: workout.mainWorkout.reduce((sum, ex) => sum + (ex.calories || 0), 0),
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Your Personalized Workout Plan</h2>
          <p className="text-muted-foreground">Follow this routine to achieve your fitness goals</p>
        </div>
        <div className="flex space-x-2">
          {user && (
            <Button
              variant="outline"
              onClick={handleSaveWorkout}
              disabled={isSaved}
              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
            >
              {isSaved ? (
                <>
                  <Heart className="w-4 h-4 mr-2 fill-current" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Workout
                </>
              )}
            </Button>
          )}
          <Button variant="outline" onClick={onReset} className="border-border bg-transparent">
            Create New Plan
          </Button>
        </div>
      </div>

      {saveMessage && (
        <Alert className={isSaved ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"}>
          <AlertDescription className={isSaved ? "text-emerald-800" : "text-red-800"}>{saveMessage}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6">
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-primary">Estimated Calories</h3>
                  <p className="text-sm text-muted-foreground">Total burn estimate</p>
                </div>
                <Badge variant="secondary" className="bg-primary text-primary-foreground text-lg px-4 py-2">
                  {workout.estimatedCalories}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-emerald-50 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-emerald-700">Machines Used</h3>
                  <p className="text-sm text-emerald-600">Gym equipment</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Wrench className="w-5 h-5 text-emerald-600" />
                  <Badge variant="secondary" className="bg-emerald-600 text-white text-lg px-4 py-2">
                    {workoutStats.totalMachines}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-blue-700">Muscle Groups</h3>
                  <p className="text-sm text-blue-600">Primary targets</p>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <Badge variant="secondary" className="bg-blue-600 text-white text-lg px-4 py-2">
                    {workoutStats.primaryMuscles.length}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Warm-up */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <span className="w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                1
              </span>
              Warm-up (5 minutes)
            </CardTitle>
            <CardDescription>Prepare your body for exercise and prevent injury</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {workout.warmup.map((exercise, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-card-foreground leading-relaxed">{exercise}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Main Workout */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                2
              </span>
              Main Workout ({workout.mainWorkout.length * 3} minutes)
            </CardTitle>
            <CardDescription>Core exercises designed to help you reach your fitness goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {loadingExercises && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span className="text-muted-foreground">Loading exercise demonstrations...</span>
              </div>
            )}

            {!loadingExercises &&
              workout.mainWorkout.map((exercise, index) => {
                const exerciseInfo = exerciseData[exercise.exercise]

                return (
                  <div key={index} className="space-y-4">
                    <EnhancedExerciseCard exercise={exercise} showMachineInfo={true} />
                    {index < workout.mainWorkout.length - 1 && <Separator className="bg-border" />}
                  </div>
                )
              })}
          </CardContent>
        </Card>

        {/* Cool-down */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <span className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                3
              </span>
              Cool-down (5 minutes)
            </CardTitle>
            <CardDescription>Help your body recover and reduce muscle soreness</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {workout.cooldown.map((exercise, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <p className="text-sm text-card-foreground leading-relaxed">{exercise}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-muted/50 border-border">
          <CardHeader>
            <CardTitle className="text-card-foreground text-lg">💡 Pro Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-card-foreground">• Focus on proper form over speed or intensity</p>
            <p className="text-sm text-card-foreground">• Stay hydrated throughout your workout</p>
            <p className="text-sm text-card-foreground">• Listen to your body and rest when needed</p>
            {workoutStats.totalMachines > 0 && (
              <p className="text-sm text-card-foreground">• Ask gym staff for machine setup help if needed</p>
            )}
            <p className="text-sm text-card-foreground">• Consistency is key - aim for 3-4 workouts per week</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
