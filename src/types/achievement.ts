export interface Achievement {
  id: string;
  dateAchieved: string;
  title: string;
  description: string;
  timeOfAchievement: string;
  tags: string[];
  temperature?: number;
  humidity?: number;
  createdAt: string;
  updatedAt: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface AchievementFormData {
  title: string;
  description: string;
  dateAchieved: string;
  timeOfAchievement: string;
  tags: string[];
} 