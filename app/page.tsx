import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dumbbell, Target, Clock, TrendingUp, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center">
            <Dumbbell className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
          Your Personal AI Fitness Coach
        </h1>
        <p className="text-lg text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
          Generate personalized workout plans tailored to your goals, equipment, and fitness level. Start your fitness
          journey with AI-powered guidance.
        </p>
        <Link href="/generate">
          <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3">
            <Dumbbell className="w-5 h-5 mr-2" />
            Generate My Workout
          </Button>
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-emerald-600" />
            </div>
            <CardTitle className="text-lg">Goal-Focused</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Whether you want to lose weight, build muscle, or improve fitness, we create plans that match your
              specific goals.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-emerald-600" />
            </div>
            <CardTitle className="text-lg">Time Efficient</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              From quick 15-minute sessions to comprehensive hour-long workouts, we fit your schedule perfectly.
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <CardTitle className="text-lg">Progressive</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Workouts adapt to your fitness level and progress, ensuring you're always challenged but never
              overwhelmed.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Star className="w-5 h-5 mr-2 text-emerald-500" />
            Quick Start
          </CardTitle>
          <CardDescription>Jump into your fitness journey with these popular options</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <Link href="/generate?goal=weight-loss&time=30&level=beginner">
              <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Beginner Weight Loss</h3>
                  <p className="text-sm text-muted-foreground">30-minute bodyweight workout for beginners</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/generate?goal=muscle-gain&time=45&level=intermediate">
              <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Muscle Building</h3>
                  <p className="text-sm text-muted-foreground">45-minute strength workout for muscle gain</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Motivational Quote */}
      <Card className="bg-emerald-50 border-emerald-200">
        <CardContent className="p-6 text-center">
          <blockquote className="text-lg font-medium text-emerald-800 mb-2">
            "The groundwork for all happiness is good health."
          </blockquote>
          <cite className="text-emerald-600">— Leigh Hunt</cite>
        </CardContent>
      </Card>
    </div>
  )
}
