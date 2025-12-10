// Machine API integration utilities
// Integrates with ExerciseDB API and YouTube API for enhanced machine information

interface ExerciseDBMachine {
  id: string
  name: string
  gifUrl: string
  target: string
  bodyPart: string
  equipment: string
  instructions: string[]
}

interface YouTubeVideo {
  id: string
  title: string
  thumbnailUrl: string
  videoUrl: string
  duration: string
}

interface EnhancedMachineData {
  exerciseData?: ExerciseDBMachine
  demoVideos?: YouTubeVideo[]
  lastUpdated: string
}

export class MachineAPIClient {
  private readonly exerciseDBKey: string
  private readonly youtubeAPIKey: string
  private readonly baseURL = "https://exercisedb.p.rapidapi.com"
  private readonly youtubeURL = "https://www.googleapis.com/youtube/v3"

  constructor() {
    this.exerciseDBKey = process.env.RAPIDAPI_KEY || ""
    this.youtubeAPIKey = process.env.YOUTUBE_API_KEY || ""
  }

  async fetchExerciseData(machineName: string): Promise<ExerciseDBMachine | null> {
    if (!this.exerciseDBKey) {
      console.warn("ExerciseDB API key not configured, using mock data")
      return this.getMockExerciseData(machineName)
    }

    try {
      const response = await fetch(`${this.baseURL}/exercises/name/${encodeURIComponent(machineName)}`, {
        headers: {
          "X-RapidAPI-Key": this.exerciseDBKey,
          "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`ExerciseDB API error: ${response.status}`)
      }

      const data = await response.json()
      return data[0] || null // Return first result
    } catch (error) {
      console.error("Failed to fetch exercise data:", error)
      return this.getMockExerciseData(machineName)
    }
  }

  async fetchDemoVideos(machineName: string, maxResults = 3): Promise<YouTubeVideo[]> {
    if (!this.youtubeAPIKey) {
      console.warn("YouTube API key not configured, using mock data")
      return this.getMockVideoData(machineName)
    }

    try {
      const searchQuery = `${machineName} exercise tutorial proper form`
      const response = await fetch(
        `${this.youtubeURL}/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&maxResults=${maxResults}&key=${this.youtubeAPIKey}`,
      )

      if (!response.ok) {
        throw new Error(`YouTube API error: ${response.status}`)
      }

      const data = await response.json()
      return data.items.map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        thumbnailUrl: item.snippet.thumbnails.medium.url,
        videoUrl: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        duration: "Unknown", // Would need additional API call for duration
      }))
    } catch (error) {
      console.error("Failed to fetch demo videos:", error)
      return this.getMockVideoData(machineName)
    }
  }

  async getEnhancedMachineData(machineName: string): Promise<EnhancedMachineData> {
    const [exerciseData, demoVideos] = await Promise.all([
      this.fetchExerciseData(machineName),
      this.fetchDemoVideos(machineName),
    ])

    return {
      exerciseData: exerciseData || undefined,
      demoVideos: demoVideos.length > 0 ? demoVideos : undefined,
      lastUpdated: new Date().toISOString(),
    }
  }

  private getMockExerciseData(machineName: string): ExerciseDBMachine | null {
    const mockData: Record<string, ExerciseDBMachine> = {
      "lat pulldown": {
        id: "lat-pulldown-1",
        name: "Lat Pulldown",
        gifUrl: "/gifs/lat-pulldown-demo.gif",
        target: "lats",
        bodyPart: "back",
        equipment: "cable",
        instructions: [
          "Sit on the lat pulldown machine with your thighs secured under the pads",
          "Grip the bar with a wide overhand grip",
          "Pull the bar down to your upper chest",
          "Squeeze your shoulder blades together",
          "Slowly return to starting position",
        ],
      },
      "chest press": {
        id: "chest-press-1",
        name: "Machine Chest Press",
        gifUrl: "/gifs/chest-press-demo.gif",
        target: "pectorals",
        bodyPart: "chest",
        equipment: "leverage machine",
        instructions: [
          "Sit on the chest press machine with back flat against pad",
          "Grip handles at chest level",
          "Press handles forward until arms are extended",
          "Slowly return to starting position",
          "Keep core engaged throughout",
        ],
      },
      "leg press": {
        id: "leg-press-1",
        name: "Leg Press",
        gifUrl: "/gifs/leg-press-demo.gif",
        target: "quadriceps",
        bodyPart: "upper legs",
        equipment: "leverage machine",
        instructions: [
          "Sit on leg press machine with back against pad",
          "Place feet on platform shoulder-width apart",
          "Lower weight by bending knees to 90 degrees",
          "Press through heels to return to start",
          "Keep knees aligned with toes",
        ],
      },
    }

    const normalizedName = machineName.toLowerCase()
    return mockData[normalizedName] || null
  }

  private getMockVideoData(machineName: string): YouTubeVideo[] {
    return [
      {
        id: "mock-video-1",
        title: `How to Use ${machineName} - Proper Form Tutorial`,
        thumbnailUrl: "/exercise-tutorial.jpg",
        videoUrl: "#",
        duration: "3:45",
      },
      {
        id: "mock-video-2",
        title: `${machineName} Common Mistakes to Avoid`,
        thumbnailUrl: "/exercise-mistakes.jpg",
        videoUrl: "#",
        duration: "2:30",
      },
    ]
  }
}

export const machineAPIClient = new MachineAPIClient()

export async function getEnhancedMachineInfo(machineId: string, machineName: string) {
  try {
    const enhancedData = await machineAPIClient.getEnhancedMachineData(machineName)
    return enhancedData
  } catch (error) {
    console.error(`Failed to get enhanced data for ${machineName}:`, error)
    return {
      exerciseData: undefined,
      demoVideos: undefined,
      lastUpdated: new Date().toISOString(),
    }
  }
}

export async function searchMachineExercises(query: string) {
  try {
    const exerciseData = await machineAPIClient.fetchExerciseData(query)
    return exerciseData
  } catch (error) {
    console.error(`Failed to search exercises for ${query}:`, error)
    return null
  }
}

export async function getMachineDemoVideos(machineName: string) {
  try {
    const videos = await machineAPIClient.fetchDemoVideos(machineName)
    return videos
  } catch (error) {
    console.error(`Failed to get demo videos for ${machineName}:`, error)
    return []
  }
}
