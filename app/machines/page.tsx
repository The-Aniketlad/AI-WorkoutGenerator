"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { MachineCard } from "@/components/machine-card"
import { machineDatabase } from "@/lib/machine-data"
import { Search, Filter, Dumbbell } from "lucide-react"

export default function MachinesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [selectedBenefit, setSelectedBenefit] = useState<string>("all")

  const machines = Object.values(machineDatabase)

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.targetedMuscles.some((muscle) => muscle.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesType = selectedType === "all" || machine.type === selectedType
    const matchesBenefit = selectedBenefit === "all" || machine.benefits.includes(selectedBenefit as any)

    return matchesSearch && matchesType && matchesBenefit
  })

  const machineTypes = ["all", ...new Set(machines.map((m) => m.type))]
  const benefits = ["all", "muscle-gain", "weight-loss", "endurance", "strength"]

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Dumbbell className="w-6 h-6 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Gym Machines Guide</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our comprehensive database of gym machines with detailed instructions, targeted muscles, and safety
          tips.
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Search & Filter
          </CardTitle>
          <CardDescription>Find the perfect machine for your workout goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search machines or muscles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Type Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Machine Type</label>
              <div className="flex flex-wrap gap-1">
                {machineTypes.map((type) => (
                  <Button
                    key={type}
                    variant={selectedType === type ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType(type)}
                    className="text-xs"
                  >
                    {type === "all" ? "All Types" : type.replace("-", " ")}
                  </Button>
                ))}
              </div>
            </div>

            {/* Benefit Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Primary Benefit</label>
              <div className="flex flex-wrap gap-1">
                {benefits.map((benefit) => (
                  <Button
                    key={benefit}
                    variant={selectedBenefit === benefit ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedBenefit(benefit)}
                    className="text-xs"
                  >
                    {benefit === "all" ? "All Benefits" : benefit.replace("-", " ")}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="mb-4">
        <p className="text-sm text-muted-foreground">
          Showing {filteredMachines.length} of {machines.length} machines
        </p>
      </div>

      {/* Machine Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMachines.map((machine) => (
          <MachineCard key={machine.id} machine={machine} showFullDetails={true} />
        ))}
      </div>

      {filteredMachines.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Dumbbell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No machines found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
