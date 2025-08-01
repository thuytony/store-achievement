import React from 'react';
import {
  Box,
  Typography,
  useTheme,
} from '@mui/material';
import {
  EmojiEvents as TrophyIcon,
  TrendingUp as TrendingIcon,
  CalendarToday as CalendarIcon,
  LocalOffer as TagIcon,
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { getAllTags } from '../utils/helpers';
import StatisticCard from './StatisticCard';

const Statistic: React.FC = () => {
  const theme = useTheme();
  const { achievements } = useSelector((state: RootState) => state.achievements);
  const allTags = getAllTags(achievements);

  const totalAchievements = achievements.length;
  const thisMonthAchievements = achievements.filter(achievement => {
    const achievementDate = new Date(achievement.dateAchieved);
    const now = new Date();
    return achievementDate.getMonth() === now.getMonth() && 
           achievementDate.getFullYear() === now.getFullYear();
  }).length;

  const uniqueTags = allTags.length;

  return (
    <Box sx={{ mb: 4 }}>
      <Box 
        sx={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: 3,
          '@media (max-width: 600px)': {
            gridTemplateColumns: '1fr',
            gap: 2,
          }
        }}
      >
        <StatisticCard
          icon={<TrophyIcon />}
          value={totalAchievements}
          label="Total Achievements"
          color="#FFD700"
        />
        
        <StatisticCard
          icon={<TrendingIcon />}
          value={thisMonthAchievements}
          label="This Month"
          color="#4CAF50"
        />
        
        <StatisticCard
          icon={<TagIcon />}
          value={uniqueTags}
          label="Unique Tags"
          color="#2196F3"
        />
        
      </Box>
    </Box>
  );
};

export default Statistic; 