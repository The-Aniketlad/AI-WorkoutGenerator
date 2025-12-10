"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, User, Palette, RefreshCw } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface AvatarPickerProps {
  currentAvatar?: string
  onAvatarChange: (avatarUrl: string) => void
  userName: string
}

// Dicebear avatar styles and options
const avatarStyles = [
  { id: "avataaars", name: "Avataaars", description: "Cartoon-style avatars" },
  { id: "big-smile", name: "Big Smile", description: "Happy face avatars" },
  { id: "bottts", name: "Bottts", description: "Robot avatars" },
  { id: "fun-emoji", name: "Fun Emoji", description: "Emoji-style avatars" },
  { id: "micah", name: "Micah", description: "Illustrated portraits" },
  { id: "personas", name: "Personas", description: "Abstract avatars" },
]

const colorSchemes = ["blue", "green", "purple", "red", "orange", "yellow", "pink", "indigo"]

export function AvatarPicker({ currentAvatar, onAvatarChange, userName }: AvatarPickerProps) {
  const [selectedStyle, setSelectedStyle] = useState("avataaars")
  const [selectedColor, setSelectedColor] = useState("blue")
  const [seed, setSeed] = useState(userName.toLowerCase().replace(/\s+/g, ""))
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Generate Dicebear avatar URL
  const generateAvatarUrl = (style: string, seedValue: string, color?: string) => {
    const baseUrl = `https://api.dicebear.com/7.x/${style}/svg`
    const params = new URLSearchParams({
      seed: seedValue,
      backgroundColor: color || selectedColor,
      size: "200",
    })
    return `${baseUrl}?${params.toString()}`
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setUploadedImage(result)
        onAvatarChange(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGeneratedAvatarSelect = (style: string, seedValue: string, color: string) => {
    const avatarUrl = generateAvatarUrl(style, seedValue, color)
    onAvatarChange(avatarUrl)
    setUploadedImage(null)
  }

  const generateRandomSeed = () => {
    const randomSeed = Math.random().toString(36).substring(7)
    setSeed(randomSeed)
  }

  const previewAvatars = colorSchemes.map((color) => ({
    url: generateAvatarUrl(selectedStyle, seed, color),
    color,
  }))

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          Choose Your Avatar
        </CardTitle>
        <CardDescription>Upload a custom photo or select from our generated avatars</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="generated" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="generated">Generated Avatars</TabsTrigger>
            <TabsTrigger value="upload">Upload Photo</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-4">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto">
                <Avatar className="w-full h-full">
                  <AvatarImage src={uploadedImage || currentAvatar} />
                  <AvatarFallback className="text-2xl">
                    {userName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>

              <div className="space-y-2">
                <Button onClick={() => fileInputRef.current?.click()} className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photo
                </Button>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                <p className="text-xs text-muted-foreground">Recommended: Square image, max 2MB</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="generated" className="space-y-6">
            {/* Style Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Avatar Style</label>
              <div className="grid grid-cols-2 gap-2">
                {avatarStyles.map((style) => (
                  <Button
                    key={style.id}
                    variant={selectedStyle === style.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedStyle(style.id)}
                    className="justify-start text-left h-auto p-3"
                  >
                    <div>
                      <div className="font-medium">{style.name}</div>
                      <div className="text-xs text-muted-foreground">{style.description}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Seed Control */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Avatar Variation</label>
                <Button variant="outline" size="sm" onClick={generateRandomSeed}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Random
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Current seed: {seed}</p>
            </div>

            {/* Color Preview Grid */}
            <div className="space-y-3">
              <label className="text-sm font-medium flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Choose Color Theme
              </label>
              <div className="grid grid-cols-4 gap-3">
                {previewAvatars.map((avatar, index) => (
                  <div
                    key={avatar.color}
                    className="text-center space-y-2 cursor-pointer group"
                    onClick={() => handleGeneratedAvatarSelect(selectedStyle, seed, avatar.color)}
                  >
                    <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border-2 border-transparent group-hover:border-emerald-500 transition-colors">
                      <img
                        src={avatar.url || "/placeholder.svg"}
                        alt={`Avatar ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs capitalize ${
                        selectedColor === avatar.color ? "bg-emerald-100 border-emerald-500" : ""
                      }`}
                    >
                      {avatar.color}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Selection Preview */}
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="w-24 h-24 mx-auto mb-3">
                <Avatar className="w-full h-full">
                  <AvatarImage src={currentAvatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-xl">
                    {userName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
              <p className="text-sm text-muted-foreground">Current Avatar</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
