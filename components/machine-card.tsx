"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { MachineInfo } from "@/types/workout"
import { Target, Zap, AlertTriangle, Play, ImageIcon } from "lucide-react"
import { useState } from "react"

interface MachineCardProps {
  machine: MachineInfo
  showFullDetails?: boolean
}

export function MachineCard({ machine, showFullDetails = false }: MachineCardProps) {
  const [imageError, setImageError] = useState(false)

  const getBenefitColor = (benefit: string) => {
    switch (benefit) {
      case "muscle-gain":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "weight-loss":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "endurance":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "strength":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{machine.name}</CardTitle>
            <CardDescription className="mt-1">Primary: {machine.primaryMuscle}</CardDescription>
          </div>
          <Badge className={getDifficultyColor(machine.difficulty)}>{machine.difficulty}</Badge>
        </div>

        {/* Machine Image/GIF */}
        <div className="relative w-full h-48 bg-muted rounded-lg overflow-hidden">
          {machine.imageUrl && !imageError ? (
            <img
              src={machine.imageUrl || "/placeholder.svg"}
              alt={machine.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageIcon className="w-12 h-12 text-muted-foreground" />
              <span className="ml-2 text-muted-foreground">Machine Image</span>
            </div>
          )}
          {machine.videoUrl && (
            <Button size="sm" className="absolute top-2 right-2 bg-black/50 hover:bg-black/70">
              <Play className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {/* Benefits */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium">Benefits</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {machine.benefits.map((benefit) => (
              <Badge key={benefit} variant="secondary" className={getBenefitColor(benefit)}>
                {benefit.replace("-", " ")}
              </Badge>
            ))}
          </div>
        </div>

        {/* Targeted Muscles */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium">Targeted Muscles</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {machine.targetedMuscles.map((muscle) => (
              <Badge key={muscle} variant="outline" className="text-xs">
                {muscle}
              </Badge>
            ))}
          </div>
        </div>

        {showFullDetails && (
          <Tabs defaultValue="instructions" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="instructions">Instructions</TabsTrigger>
              <TabsTrigger value="alternatives">Alternatives</TabsTrigger>
              <TabsTrigger value="safety">Safety</TabsTrigger>
            </TabsList>

            <TabsContent value="instructions" className="mt-4">
              <div className="space-y-2">
                {machine.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </span>
                    <p className="text-sm text-muted-foreground">{instruction}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="alternatives" className="mt-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground mb-3">
                  If this machine is unavailable, try these alternatives:
                </p>
                {machine.alternatives.map((alternative, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span className="text-sm">{alternative}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="safety" className="mt-4">
              <div className="space-y-2">
                {machine.safetyTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  )
}
