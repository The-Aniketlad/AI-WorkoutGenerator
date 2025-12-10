"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Settings, Moon, Sun, Monitor, Bell, Globe, Scale, Clock, Trash2 } from "lucide-react"
import { useTheme } from "@/contexts/theme-context"
import { useAuth } from "@/contexts/auth-context"

interface UserSettings {
  notifications: {
    workoutReminders: boolean
    weeklyProgress: boolean
    achievements: boolean
  }
  preferences: {
    language: string
    units: "metric" | "imperial"
    timeFormat: "12h" | "24h"
    weekStartsOn: "sunday" | "monday"
  }
}

const defaultSettings: UserSettings = {
  notifications: {
    workoutReminders: true,
    weeklyProgress: true,
    achievements: true,
  },
  preferences: {
    language: "en",
    units: "metric",
    timeFormat: "12h",
    weekStartsOn: "monday",
  },
}

export default function SettingsPage() {
  const { theme, setTheme, actualTheme } = useTheme()
  const { user } = useAuth()
  const [settings, setSettings] = useState<UserSettings>(defaultSettings)
  const [saveMessage, setSaveMessage] = useState("")

  useEffect(() => {
    // Load user settings from localStorage
    if (user) {
      const savedSettings = localStorage.getItem(`fitgen_settings_${user.id}`)
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings))
      }
    }
  }, [user])

  const handleSaveSettings = () => {
    if (user) {
      localStorage.setItem(`fitgen_settings_${user.id}`, JSON.stringify(settings))
      setSaveMessage("Settings saved successfully!")
      setTimeout(() => setSaveMessage(""), 3000)
    }
  }

  const handleClearData = () => {
    if (user && confirm("Are you sure you want to clear all your data? This action cannot be undone.")) {
      // Clear user-specific data
      localStorage.removeItem(`fitgen_settings_${user.id}`)
      localStorage.removeItem("fitgen_saved_workouts")
      setSaveMessage("All data cleared successfully!")
      setTimeout(() => setSaveMessage(""), 3000)
    }
  }

  const updateNotificationSetting = (key: keyof UserSettings["notifications"], value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value,
      },
    }))
  }

  const updatePreferenceSetting = (key: keyof UserSettings["preferences"], value: string) => {
    setSettings((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value,
      },
    }))
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center space-x-4 mb-8">
        <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
          <Settings className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Customize your FitGen experience</p>
        </div>
      </div>

      {saveMessage && (
        <Alert className="mb-6 border-emerald-200 bg-emerald-50">
          <AlertDescription className="text-emerald-800">{saveMessage}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-6">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              {actualTheme === "dark" ? (
                <Moon className="w-5 h-5 mr-2 text-emerald-500" />
              ) : (
                <Sun className="w-5 h-5 mr-2 text-emerald-500" />
              )}
              Appearance
            </CardTitle>
            <CardDescription>Customize how FitGen looks and feels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="theme">Theme</Label>
                <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
              </div>
              <Select value={theme} onValueChange={(value: "light" | "dark" | "system") => setTheme(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">
                    <div className="flex items-center">
                      <Sun className="w-4 h-4 mr-2" />
                      Light
                    </div>
                  </SelectItem>
                  <SelectItem value="dark">
                    <div className="flex items-center">
                      <Moon className="w-4 h-4 mr-2" />
                      Dark
                    </div>
                  </SelectItem>
                  <SelectItem value="system">
                    <div className="flex items-center">
                      <Monitor className="w-4 h-4 mr-2" />
                      System
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="w-5 h-5 mr-2 text-emerald-500" />
              Notifications
            </CardTitle>
            <CardDescription>Manage your notification preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="workout-reminders">Workout Reminders</Label>
                <p className="text-sm text-muted-foreground">Get reminded to stay consistent with your workouts</p>
              </div>
              <Switch
                id="workout-reminders"
                checked={settings.notifications.workoutReminders}
                onCheckedChange={(checked) => updateNotificationSetting("workoutReminders", checked)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="weekly-progress">Weekly Progress</Label>
                <p className="text-sm text-muted-foreground">Receive weekly summaries of your fitness progress</p>
              </div>
              <Switch
                id="weekly-progress"
                checked={settings.notifications.weeklyProgress}
                onCheckedChange={(checked) => updateNotificationSetting("weeklyProgress", checked)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="achievements">Achievement Notifications</Label>
                <p className="text-sm text-muted-foreground">Get notified when you unlock new achievements</p>
              </div>
              <Switch
                id="achievements"
                checked={settings.notifications.achievements}
                onCheckedChange={(checked) => updateNotificationSetting("achievements", checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="w-5 h-5 mr-2 text-emerald-500" />
              Preferences
            </CardTitle>
            <CardDescription>Customize your regional and display preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <Select
                  value={settings.preferences.language}
                  onValueChange={(value) => updatePreferenceSetting("language", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Español</SelectItem>
                    <SelectItem value="fr">Français</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="units">Units</Label>
                <Select
                  value={settings.preferences.units}
                  onValueChange={(value: "metric" | "imperial") => updatePreferenceSetting("units", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metric">
                      <div className="flex items-center">
                        <Scale className="w-4 h-4 mr-2" />
                        Metric (kg, cm)
                      </div>
                    </SelectItem>
                    <SelectItem value="imperial">
                      <div className="flex items-center">
                        <Scale className="w-4 h-4 mr-2" />
                        Imperial (lbs, ft)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time-format">Time Format</Label>
                <Select
                  value={settings.preferences.timeFormat}
                  onValueChange={(value: "12h" | "24h") => updatePreferenceSetting("timeFormat", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12h">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        12-hour (AM/PM)
                      </div>
                    </SelectItem>
                    <SelectItem value="24h">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        24-hour
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="week-starts">Week Starts On</Label>
                <Select
                  value={settings.preferences.weekStartsOn}
                  onValueChange={(value: "sunday" | "monday") => updatePreferenceSetting("weekStartsOn", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monday">Monday</SelectItem>
                    <SelectItem value="sunday">Sunday</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account */}
        {user && (
          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Manage your account data and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Account Status</p>
                  <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
                </div>
                <Badge variant="secondary">Active</Badge>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-red-600">Clear All Data</p>
                  <p className="text-sm text-muted-foreground">
                    Remove all saved workouts, settings, and progress data
                  </p>
                </div>
                <Button variant="destructive" size="sm" onClick={handleClearData}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Data
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSaveSettings} className="bg-emerald-500 hover:bg-emerald-600">
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  )
}
