import { Achievement } from '../types/achievement';

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatTime = (time: string): string => {
  return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const sortAchievements = (
  achievements: Achievement[],
  sortBy: 'date' | 'title' | 'time',
  sortOrder: 'asc' | 'desc'
): Achievement[] => {
  return [...achievements].sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'date':
        comparison = new Date(a.dateAchieved).getTime() - new Date(b.dateAchieved).getTime();
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'time':
        comparison = a.timeOfAchievement.localeCompare(b.timeOfAchievement);
        break;
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });
};

export const filterAchievements = (
  achievements: Achievement[],
  searchTerm: string,
  filterTags: string[]
): Achievement[] => {
  return achievements.filter(achievement => {
    const matchesSearch = searchTerm === '' || 
      achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesTags = filterTags.length === 0 || 
      filterTags.some(tag => achievement.tags.includes(tag));
    
    return matchesSearch && matchesTags;
  });
};

export const getAllTags = (achievements: Achievement[]): string[] => {
  const tagSet = new Set<string>();
  achievements.forEach(achievement => {
    achievement.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}; 