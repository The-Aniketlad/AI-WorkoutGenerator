"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Edit3, Save, X, Calendar, Target, TrendingUp, Award, Activity, Clock, Flame, Camera } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { UserAvatar } from "@/components/user-avatar"
import { AvatarPicker } from "@/components/avatar-picker"

const fitnessLevels = [
  { value: "beginner", label: "Beginner - New to exercise" },
  { value: "intermediate", label: "Intermediate - Some experience" },
  { value: "advanced", label: "Advanced - Very experienced" },
]

const fitnessGoals = [
  { id: "weight-loss", label: "Weight Loss" },
  { id: "muscle-gain", label: "Muscle Gain" },
  { id: "endurance", label: "Improve Endurance" },
  { id: "strength", label: "Build Strength" },
  { id: "flexibility", label: "Increase Flexibility" },
  { id: "general", label: "General Fitness" },
]

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false)
  const [editData, setEditData] = useState({
    name: "",
    age: "",
    fitnessLevel: "",
    goals: [] as string[],
    avatar: "",
  })
  const [success, setSuccess] = useState("")

  // Mock user stats - in a real app, this would come from a database
  const [userStats] = useState({
    totalWorkouts: 24,
    currentStreak: 7,
    longestStreak: 12,
    totalMinutes: 720,
    caloriesBurned: 4800,
    weeklyGoal: 5,
    weeklyCompleted: 3,
  })

  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }

    setEditData({
      name: user.name,
      age: user.age?.toString() || "",
      fitnessLevel: user.fitnessLevel,
      goals: user.goals,
      avatar: user.avatar || "",
    })
  }, [user, router])

  if (!user) {
    return null
  }

  const handleSave = () => {
    // In a real app, this would update the user in the database
    const updatedUser = {
      ...user,
      name: editData.name,
      age: editData.age ? Number.parseInt(editData.age) : undefined,
      fitnessLevel: editData.fitnessLevel,
      goals: editData.goals,
      avatar: editData.avatar,
    }

    // Update localStorage for demo
    localStorage.setItem("fitgen_user", JSON.stringify(updatedUser))

    // Update users array
    const users = JSON.parse(localStorage.getItem("fitgen_users") || "[]")
    const updatedUsers = users.map((u: any) => (u.id === user.id ? { ...u, ...updatedUser } : u))
    localStorage.setItem("fitgen_users", JSON.stringify(updatedUsers))

    setSuccess("Profile updated successfully!")
    setIsEditing(false)

    // Clear success message after 3 seconds
    setTimeout(() => setSuccess(""), 3000)
  }

  const handleCancel = () => {
    setEditData({
      name: user.name,
      age: user.age?.toString() || "",
      fitnessLevel: user.fitnessLevel,
      goals: user.goals,
      avatar: user.avatar || "",
    })
    setIsEditing(false)
  }

  const handleGoalChange = (goalId: string, checked: boolean) => {
    if (checked) {
      setEditData((prev) => ({ ...prev, goals: [...prev.goals, goalId] }))
    } else {
      setEditData((prev) => ({ ...prev, goals: prev.goals.filter((g) => g !== goalId) }))
    }
  }

  const handleAvatarChange = (avatarUrl: string) => {
    setEditData((prev) => ({ ...prev, avatar: avatarUrl }))
  }

  const joinDate = new Date(user.joinDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const weeklyProgress = (userStats.weeklyCompleted / userStats.weeklyGoal) * 100

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <UserAvatar src={user.avatar} name={user.name} size="xl" />
            <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0">
                  <Camera className="w-4 h-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Change Avatar</DialogTitle>
                  <DialogDescription>Choose a new avatar for your profile</DialogDescription>
                </DialogHeader>
                <AvatarPicker
                  currentAvatar={editData.avatar || user.avatar}
                  onAvatarChange={handleAvatarChange}
                  userName={user.name}
                />
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAvatarDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      setIsAvatarDialogOpen(false)
                      handleSave()
                    }}
                  >
                    Save Avatar
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{user.name}</h1>
            <p className="text-muted-foreground">Member since {joinDate}</p>
          </div>
        </div>

        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} variant="outline">
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button onClick={handleSave} size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button onClick={handleCancel} variant="outline" size="sm">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      {success && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <AlertDescription className="text-emerald-800">{success}</AlertDescription>
        </Alert>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Your personal details and fitness preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={editData.name}
                    onChange={(e) => setEditData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                ) : (
                  <p className="text-foreground font-medium">{user.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <p className="text-foreground font-medium">{user.email}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                {isEditing ? (
                  <Input
                    id="age"
                    type="number"
                    placeholder="25"
                    value={editData.age}
                    onChange={(e) => setEditData((prev) => ({ ...prev, age: e.target.value }))}
                  />
                ) : (
                  <p className="text-foreground font-medium">{user.age || "Not specified"}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="fitnessLevel">Fitness Level</Label>
                {isEditing ? (
                  <Select
                    value={editData.fitnessLevel}
                    onValueChange={(value) => setEditData((prev) => ({ ...prev, fitnessLevel: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fitnessLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Badge variant="secondary" className="capitalize">
                    {user.fitnessLevel}
                  </Badge>
                )}
              </div>

              <div className="space-y-3">
                <Label>Fitness Goals</Label>
                {isEditing ? (
                  <div className="grid grid-cols-2 gap-3">
                    {fitnessGoals.map((goal) => (
                      <div key={goal.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={goal.id}
                          checked={editData.goals.includes(goal.id)}
                          onCheckedChange={(checked) => handleGoalChange(goal.id, checked as boolean)}
                        />
                        <Label htmlFor={goal.id} className="text-sm">
                          {goal.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.goals.map((goalId) => {
                      const goal = fitnessGoals.find((g) => g.id === goalId)
                      return (
                        <Badge key={goalId} variant="outline">
                          {goal?.label}
                        </Badge>
                      )
                    })}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats and Progress */}
        <div className="space-y-6">
          {/* Weekly Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-5 h-5 mr-2 text-emerald-500" />
                Weekly Progress
              </CardTitle>
              <CardDescription>Your workout goal for this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Workouts completed</span>
                  <span className="font-medium">
                    {userStats.weeklyCompleted} / {userStats.weeklyGoal}
                  </span>
                </div>
                <Progress value={weeklyProgress} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  {userStats.weeklyGoal - userStats.weeklyCompleted > 0
                    ? `${userStats.weeklyGoal - userStats.weeklyCompleted} more workouts to reach your goal!`
                    : "Great job! You've reached your weekly goal!"}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Fitness Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-emerald-500" />
                Fitness Stats
              </CardTitle>
              <CardDescription>Your overall fitness journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Activity className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
                  <p className="text-2xl font-bold text-foreground">{userStats.totalWorkouts}</p>
                  <p className="text-sm text-muted-foreground">Total Workouts</p>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Award className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
                  <p className="text-2xl font-bold text-foreground">{userStats.currentStreak}</p>
                  <p className="text-sm text-muted-foreground">Current Streak</p>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
                  <p className="text-2xl font-bold text-foreground">{userStats.totalMinutes}</p>
                  <p className="text-sm text-muted-foreground">Total Minutes</p>
                </div>

                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Flame className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
                  <p className="text-2xl font-bold text-foreground">{userStats.caloriesBurned}</p>
                  <p className="text-sm text-muted-foreground">Calories Burned</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2 text-emerald-500" />
                Achievements
              </CardTitle>
              <CardDescription>Your fitness milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-emerald-800">7-Day Streak</p>
                    <p className="text-sm text-emerald-600">Completed workouts for 7 days in a row</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground">First Month</p>
                    <p className="text-sm text-muted-foreground">Complete 30 workouts (24/30)</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                    <Flame className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground">Calorie Crusher</p>
                    <p className="text-sm text-muted-foreground">Burn 5000 calories (4800/5000)</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-8" />

      <Card>
        <CardHeader>
          <CardTitle className="text-red-600">Danger Zone</CardTitle>
          <CardDescription>Irreversible actions for your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" onClick={logout}>
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
