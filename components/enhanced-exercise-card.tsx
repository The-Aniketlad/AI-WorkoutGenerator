"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Play, Info, Target, Dumbbell, Wrench, ExternalLink } from "lucide-react"
import { MachineCard } from "./machine-card"
import type { EnhancedExercise } from "@/types/workout"
import Image from "next/image"

interface EnhancedExerciseCardProps {
  exercise: EnhancedExercise
  showMachineInfo?: boolean
}

export function EnhancedExerciseCard({ exercise, showMachineInfo = true }: EnhancedExerciseCardProps) {
  const [imageError, setImageError] = useState(false)
  const [enhancedData, setEnhancedData] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadEnhancedData = async () => {
      if (!exercise.machine) return

      setLoading(true)
      try {
        const response = await fetch(`/api/machines?id=${exercise.machine.id}&enhanced=true`)
        if (response.ok) {
          const data = await response.json()
          setEnhancedData(data.enhanced)
        }
      } catch (error) {
        console.error("Failed to load enhanced data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadEnhancedData()
  }, [exercise.machine])

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="grid lg:grid-cols-3 gap-0">
          {/* Exercise Image/GIF */}
          <div className="relative bg-muted/50 flex items-center justify-center p-4">
            {!imageError && (exercise.machine?.gifUrl || exercise.machine?.imageUrl) ? (
              <Image
                src={exercise.machine?.gifUrl || exercise.machine?.imageUrl || "/placeholder.svg"}
                alt={`${exercise.exercise} demonstration`}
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

            {exercise.machine && (
              <Badge className="absolute top-2 left-2 bg-emerald-500 text-white">
                <Wrench className="w-3 h-3 mr-1" />
                Machine
              </Badge>
            )}
          </div>

          {/* Exercise Details */}
          <div className="lg:col-span-2 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-xl font-semibold text-foreground mb-2">{exercise.exercise}</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline" className="capitalize">
                    <Target className="w-3 h-3 mr-1" />
                    {exercise.primaryMuscle}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    <Dumbbell className="w-3 h-3 mr-1" />
                    {exercise.machine ? exercise.machine.type : "bodyweight"}
                  </Badge>
                  <Badge variant="outline">{exercise.sets}</Badge>
                  {exercise.calories && (
                    <Badge variant="outline" className="bg-orange-50 text-orange-700">
                      {exercise.calories} cal
                    </Badge>
                  )}
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Info className="w-4 h-4 mr-2" />
                    Details
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <span>{exercise.exercise}</span>
                      <Badge variant="outline" className="capitalize">
                        {exercise.primaryMuscle}
                      </Badge>
                    </DialogTitle>
                  </DialogHeader>

                  <Tabs defaultValue="exercise" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="exercise">Exercise Info</TabsTrigger>
                      {exercise.machine && <TabsTrigger value="machine">Machine Guide</TabsTrigger>}
                      {enhancedData && <TabsTrigger value="videos">Demo Videos</TabsTrigger>}
                    </TabsList>

                    <TabsContent value="exercise" className="space-y-4">
                      <div className="flex justify-center">
                        {!imageError && (exercise.machine?.gifUrl || exercise.machine?.imageUrl) ? (
                          <Image
                            src={exercise.machine?.gifUrl || exercise.machine?.imageUrl || "/placeholder.svg"}
                            alt={`${exercise.exercise} demonstration`}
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
                        <h4 className="font-semibold mb-2">Exercise Description:</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exercise.description}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Targeted Muscles:</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="default">{exercise.primaryMuscle}</Badge>
                          {exercise.targetedMuscles.map((muscle) => (
                            <Badge key={muscle} variant="outline">
                              {muscle}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {exercise.alternatives && (
                        <div>
                          <h4 className="font-semibold mb-2">Alternative Exercises:</h4>
                          <div className="grid grid-cols-2 gap-2">
                            {exercise.alternatives.map((alt, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                                <span className="text-sm">{alt}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <Separator />

                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-muted-foreground">Difficulty</p>
                          <Badge variant="secondary" className="capitalize">
                            {exercise.difficulty}
                          </Badge>
                        </div>
                        <div>
                          <p className="font-medium text-muted-foreground">Benefits</p>
                          <div className="flex flex-wrap gap-1">
                            {exercise.benefits.map((benefit) => (
                              <Badge key={benefit} variant="outline" className="text-xs">
                                {benefit.replace("-", " ")}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-muted-foreground">Calories</p>
                          <p className="font-semibold">{exercise.calories || "N/A"}</p>
                        </div>
                      </div>
                    </TabsContent>

                    {exercise.machine && (
                      <TabsContent value="machine" className="space-y-4">
                        <MachineCard machine={exercise.machine} showFullDetails={true} />
                      </TabsContent>
                    )}

                    {enhancedData?.demoVideos && (
                      <TabsContent value="videos" className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-4">Demo Videos</h4>
                          <div className="grid gap-4">
                            {enhancedData.demoVideos.map((video: any) => (
                              <Card key={video.id} className="p-4">
                                <div className="flex items-start space-x-4">
                                  <img
                                    src={video.thumbnailUrl || "/placeholder.svg"}
                                    alt={video.title}
                                    className="w-24 h-18 object-cover rounded"
                                  />
                                  <div className="flex-1">
                                    <h5 className="font-medium mb-1">{video.title}</h5>
                                    <p className="text-sm text-muted-foreground mb-2">Duration: {video.duration}</p>
                                    <Button size="sm" variant="outline" asChild>
                                      <a href={video.videoUrl} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="w-4 h-4 mr-2" />
                                        Watch Video
                                      </a>
                                    </Button>
                                  </div>
                                </div>
                              </Card>
                            ))}
                          </div>
                        </div>
                      </TabsContent>
                    )}
                  </Tabs>
                </DialogContent>
              </Dialog>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exercise.description}</p>

            {exercise.machine && showMachineInfo && (
              <div className="bg-emerald-50 dark:bg-emerald-950 rounded-lg p-3 mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Wrench className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-800 dark:text-emerald-200">
                    Machine: {exercise.machine.name}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {exercise.machine.benefits.map((benefit) => (
                    <Badge key={benefit} variant="outline" className="text-xs bg-emerald-100 text-emerald-700">
                      {benefit.replace("-", " ")}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="text-xs text-muted-foreground">
              <p>
                <strong>Primary:</strong> {exercise.primaryMuscle} •<strong> Difficulty:</strong> {exercise.difficulty}{" "}
                •<strong> Calories:</strong> {exercise.calories || "N/A"}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
