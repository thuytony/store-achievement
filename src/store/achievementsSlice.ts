import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Achievement } from '../types/achievement';

interface AchievementsState {
  achievements: Achievement[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  sortBy: 'date' | 'title' | 'time';
  sortOrder: 'asc' | 'desc';
  filterTags: string[];
}

const initialState: AchievementsState = {
  achievements: [],
  loading: false,
  error: null,
  searchTerm: '',
  sortBy: 'date',
  sortOrder: 'desc',
  filterTags: [],
};

const achievementsSlice = createSlice({
  name: 'achievements',
  initialState,
  reducers: {
    addAchievement: (state, action: PayloadAction<Achievement>) => {
      state.achievements.push(action.payload);
    },
    updateAchievement: (state, action: PayloadAction<Achievement>) => {
      const index = state.achievements.findIndex(achievement => achievement.id === action.payload.id);
      if (index !== -1) {
        state.achievements[index] = action.payload;
      }
    },
    deleteAchievement: (state, action: PayloadAction<string>) => {
      state.achievements = state.achievements.filter(achievement => achievement.id !== action.payload);
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSortBy: (state, action: PayloadAction<'date' | 'title' | 'time'>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.sortOrder = action.payload;
    },
    setFilterTags: (state, action: PayloadAction<string[]>) => {
      state.filterTags = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addAchievement,
  updateAchievement,
  deleteAchievement,
  setSearchTerm,
  setSortBy,
  setSortOrder,
  setFilterTags,
  setLoading,
  setError,
} = achievementsSlice.actions;

export default achievementsSlice.reducer; 