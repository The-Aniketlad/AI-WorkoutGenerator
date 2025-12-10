"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import type { WorkoutInputs } from "@/app/page"

interface WorkoutFormProps {
  onSubmit: (inputs: WorkoutInputs) => void
}

export function WorkoutForm({ onSubmit }: WorkoutFormProps) {
  const [goal, setGoal] = useState("")
  const [equipment, setEquipment] = useState("")
  const [time, setTime] = useState([30])
  const [level, setLevel] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (goal && equipment && level) {
      onSubmit({
        goal,
        equipment,
        time: time[0],
        level,
      })
    }
  }

  const isFormValid = goal && equipment && level

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="goal" className="text-sm font-medium text-foreground">
            Fitness Goal
          </Label>
          <Select value={goal} onValueChange={setGoal}>
            <SelectTrigger className="bg-input border-border">
              <SelectValue placeholder="Select your goal" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weight-loss">Weight Loss</SelectItem>
              <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
              <SelectItem value="general-fitness">General Fitness</SelectItem>
              <SelectItem value="endurance">Endurance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="equipment" className="text-sm font-medium text-foreground">
            Available Equipment
          </Label>
          <Select value={equipment} onValueChange={setEquipment}>
            <SelectTrigger className="bg-input border-border">
              <SelectValue placeholder="Select equipment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bodyweight">Bodyweight Only</SelectItem>
              <SelectItem value="basic">Basic Equipment (Dumbbells, Resistance Bands)</SelectItem>
              <SelectItem value="full-gym">Full Gym Access</SelectItem>
              <SelectItem value="home-gym">Home Gym Setup</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-medium text-foreground">Workout Duration: {time[0]} minutes</Label>
        <div className="px-2">
          <Slider value={time} onValueChange={setTime} max={90} min={15} step={15} className="w-full" />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>15 min</span>
            <span>45 min</span>
            <span>90 min</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="level" className="text-sm font-medium text-foreground">
          Fitness Level
        </Label>
        <div className="grid grid-cols-3 gap-3">
          {["beginner", "intermediate", "advanced"].map((levelOption) => (
            <Card
              key={levelOption}
              className={`cursor-pointer transition-all border-2 ${
                level === levelOption ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
              onClick={() => setLevel(levelOption)}
            >
              <CardContent className="p-4 text-center">
                <div className="font-medium text-card-foreground capitalize">{levelOption}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {levelOption === "beginner" && "New to exercise"}
                  {levelOption === "intermediate" && "Some experience"}
                  {levelOption === "advanced" && "Very experienced"}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Button
        type="submit"
        disabled={!isFormValid}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3"
      >
        Generate My Workout Plan
      </Button>
    </form>
  )
}
