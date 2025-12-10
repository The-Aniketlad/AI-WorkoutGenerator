"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { BookOpen, Search, Filter, Calendar, Clock, Dumbbell, Trash2, Eye, Heart } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { WorkoutPlan } from "@/components/workout-plan"
import type { GeneratedWorkout } from "@/types/workout"

interface SavedWorkout {
  id: string
  title: string
  goal: string
  duration: number
  level: string
  equipment: string
  workout: GeneratedWorkout
  savedDate: string
  userId: string
}

export default function WorkoutsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [savedWorkouts, setSavedWorkouts] = useState<SavedWorkout[]>([])
  const [filteredWorkouts, setFilteredWorkouts] = useState<SavedWorkout[]>([])
  const [selectedWorkout, setSelectedWorkout] = useState<SavedWorkout | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterGoal, setFilterGoal] = useState("all")
  const [filterLevel, setFilterLevel] = useState("all")

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    // Load saved workouts from localStorage
    const saved = JSON.parse(localStorage.getItem("fitgen_saved_workouts") || "[]")
    const userWorkouts = saved.filter((w: SavedWorkout) => w.userId === user.id)
    setSavedWorkouts(userWorkouts)
    setFilteredWorkouts(userWorkouts)
  }, [user, router])

  useEffect(() => {
    // Apply filters
    let filtered = savedWorkouts

    if (searchTerm) {
      filtered = filtered.filter(
        (workout) =>
          workout.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          workout.goal.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterGoal !== "all") {
      filtered = filtered.filter((workout) => workout.goal === filterGoal)
    }

    if (filterLevel !== "all") {
      filtered = filtered.filter((workout) => workout.level === filterLevel)
    }

    setFilteredWorkouts(filtered)
  }, [searchTerm, filterGoal, filterLevel, savedWorkouts])

  const handleDeleteWorkout = (workoutId: string) => {
    const allSaved = JSON.parse(localStorage.getItem("fitgen_saved_workouts") || "[]")
    const updated = allSaved.filter((w: SavedWorkout) => w.id !== workoutId)
    localStorage.setItem("fitgen_saved_workouts", JSON.stringify(updated))

    const userWorkouts = updated.filter((w: SavedWorkout) => w.userId === user?.id)
    setSavedWorkouts(userWorkouts)
  }

  const handleViewWorkout = (workout: SavedWorkout) => {
    setSelectedWorkout(workout)
  }

  const handleBackToList = () => {
    setSelectedWorkout(null)
  }

  if (!user) {
    return null
  }

  if (selectedWorkout) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Button variant="outline" onClick={handleBackToList}>
            ← Back to Saved Workouts
          </Button>
        </div>
        <WorkoutPlan workout={selectedWorkout.workout} onReset={handleBackToList} />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Saved Workouts</h1>
            <p className="text-muted-foreground">Your collection of personalized fitness plans</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {savedWorkouts.length} saved
        </Badge>
      </div>

      {savedWorkouts.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No saved workouts yet</h3>
            <p className="text-muted-foreground mb-6">
              Generate and save your first workout to build your personal fitness library
            </p>
            <Button onClick={() => router.push("/generate")}>
              <Dumbbell className="w-4 h-4 mr-2" />
              Generate Workout
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search workouts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Select value={filterGoal} onValueChange={setFilterGoal}>
                    <SelectTrigger className="w-40">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Goals</SelectItem>
                      <SelectItem value="weight-loss">Weight Loss</SelectItem>
                      <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                      <SelectItem value="general">General Fitness</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterLevel} onValueChange={setFilterLevel}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Workout Grid */}
          {filteredWorkouts.length === 0 ? (
            <Alert>
              <AlertDescription>
                No workouts match your current filters. Try adjusting your search or filter criteria.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWorkouts.map((workout) => (
                <Card key={workout.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{workout.title}</CardTitle>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline" className="capitalize">
                            {workout.goal.replace("-", " ")}
                          </Badge>
                          <Badge variant="secondary" className="capitalize">
                            {workout.level}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteWorkout(workout.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{workout.duration} min</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Dumbbell className="w-4 h-4 text-muted-foreground" />
                        <span className="capitalize">{workout.equipment}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Saved {new Date(workout.savedDate).toLocaleDateString()}</span>
                    </div>

                    <div className="text-sm">
                      <p className="font-medium mb-1">Exercises Preview:</p>
                      <p className="text-muted-foreground">
                        {workout.workout.mainWorkout
                          .slice(0, 2)
                          .map((ex) => ex.exercise)
                          .join(", ")}
                        {workout.workout.mainWorkout.length > 2 && ` +${workout.workout.mainWorkout.length - 2} more`}
                      </p>
                    </div>

                    <Button onClick={() => handleViewWorkout(workout)} className="w-full">
                      <Eye className="w-4 h-4 mr-2" />
                      View Workout
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
