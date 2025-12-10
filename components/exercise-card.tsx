"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Play, Info, Target, Dumbbell } from "lucide-react"
import Image from "next/image"

interface Exercise {
  id: string
  name: string
  gifUrl: string
  target: string
  bodyPart: string
  equipment: string
  instructions: string[]
}

interface ExerciseCardProps {
  exercise: Exercise
  sets: string
  description: string
}

export function ExerciseCard({ exercise, sets, description }: ExerciseCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="grid md:grid-cols-3 gap-0">
          {/* Exercise Image/GIF */}
          <div className="relative bg-muted/50 flex items-center justify-center p-4">
            {!imageError ? (
              <Image
                src={exercise.gifUrl || "/placeholder.svg"}
                alt={`${exercise.name} demonstration`}
                width={200}
                height={200}
                className="rounded-lg object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                <Play className="w-12 h-12 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Exercise Details */}
          <div className="md:col-span-2 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-xl font-semibold text-foreground mb-2">{exercise.name}</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline" className="capitalize">
                    <Target className="w-3 h-3 mr-1" />
                    {exercise.target}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    <Dumbbell className="w-3 h-3 mr-1" />
                    {exercise.equipment}
                  </Badge>
                  <Badge variant="outline">{sets}</Badge>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Info className="w-4 h-4 mr-2" />
                    Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <span>{exercise.name}</span>
                      <Badge variant="outline" className="capitalize">
                        {exercise.bodyPart}
                      </Badge>
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      {!imageError ? (
                        <Image
                          src={exercise.gifUrl || "/placeholder.svg"}
                          alt={`${exercise.name} demonstration`}
                          width={300}
                          height={300}
                          className="rounded-lg"
                          onError={() => setImageError(true)}
                        />
                      ) : (
                        <div className="w-72 h-72 bg-muted rounded-lg flex items-center justify-center">
                          <Play className="w-16 h-16 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Instructions:</h4>
                      <ol className="space-y-2">
                        {exercise.instructions.map((instruction, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            <span className="text-sm leading-relaxed">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-muted-foreground">Target Muscle</p>
                        <p className="capitalize">{exercise.target}</p>
                      </div>
                      <div>
                        <p className="font-medium text-muted-foreground">Body Part</p>
                        <p className="capitalize">{exercise.bodyPart}</p>
                      </div>
                      <div>
                        <p className="font-medium text-muted-foreground">Equipment</p>
                        <p className="capitalize">{exercise.equipment}</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>

            <div className="text-xs text-muted-foreground">
              <p>
                <strong>Target:</strong> {exercise.target} • <strong>Body Part:</strong> {exercise.bodyPart}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
