import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Box,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Thermostat as ThermostatIcon,
  Opacity as HumidityIcon,
} from '@mui/icons-material';
import { Achievement } from '../types/achievement';
import { formatDate, formatTime } from '../utils/helpers';

interface AchievementCardProps {
  achievement: Achievement;
  onEdit: (achievement: Achievement) => void;
  onDelete: (id: string) => void;
}

const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  onEdit,
  onDelete,
}) => {
  // Generate a color based on achievement title for consistent theming
  const getCardColor = (title: string) => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#D9B129', '#DDA0DD', '#98D8C8', '#F7DC6F'];
    const index = title.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const cardColor = getCardColor(achievement.title);

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        background: `linear-gradient(135deg, ${cardColor}08 0%, ${cardColor}15 100%)`,
        border: `1px solid ${cardColor}30`,
        borderRadius: 3,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: `linear-gradient(90deg, transparent, ${cardColor}20, transparent)`,
          transition: 'left 0.5s',
        },
        '&:hover': {
          transform: 'translateY(-4px) scale(1.02)',
          boxShadow: `0 12px 24px ${cardColor}40`,
          borderColor: cardColor,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography 
          variant="h6" 
          component="h3" 
          gutterBottom
          className="achievement-title"
          sx={{
            fontWeight: 600,
            transition: 'color 0.3s ease',
            background: `linear-gradient(135deg, ${cardColor}, ${cardColor}80)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 2,
          }}
        >
          {achievement.title}
        </Typography>
        
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{
            lineHeight: 1.6,
            mb: 2,
            fontStyle: 'italic',
          }}
        >
          {achievement.description}
        </Typography>
        
        <Stack spacing={1.5}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography 
              variant="caption" 
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                fontSize: '0.75rem',
              }}
            >
              📅 {formatDate(achievement.dateAchieved)}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography 
              variant="caption" 
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                fontSize: '0.75rem',
              }}
            >
              ⏰ {formatTime(achievement.timeOfAchievement)}
            </Typography>
          </Box>
          
          {(achievement.temperature !== undefined || achievement.humidity !== undefined) && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
              {achievement.temperature !== undefined && (
                <Box 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 0.5,
                    p: 0.5,
                    borderRadius: 1,
                    background: `${cardColor}15`,
                    border: `1px solid ${cardColor}30`,
                  }}
                >
                  <ThermostatIcon fontSize="small" sx={{ color: cardColor }} />
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {achievement.temperature}°C
                  </Typography>
                </Box>
              )}
              
              {achievement.humidity !== undefined && (
                <Box 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 0.5,
                    p: 0.5,
                    borderRadius: 1,
                    background: `${cardColor}15`,
                    border: `1px solid ${cardColor}30`,
                  }}
                >
                  <HumidityIcon fontSize="small" sx={{ color: cardColor }} />
                  <Typography variant="caption" sx={{ fontWeight: 600 }}>
                    {achievement.humidity}%
                  </Typography>
                </Box>
              )}
            </Box>
          )}
        </Stack>
        
        {achievement.tags.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography 
              variant="caption" 
              color="text.secondary" 
              display="block" 
              gutterBottom
              sx={{ fontWeight: 600, mb: 1 }}
            >
              🏷️ Tags:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {achievement.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: cardColor,
                    color: cardColor,
                    fontWeight: 500,
                    '&:hover': {
                      background: `${cardColor}15`,
                      borderColor: cardColor,
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}
      </CardContent>
      
      <Divider sx={{ borderColor: `${cardColor}20` }} />
      
      <CardActions 
        className="action-buttons"
        sx={{ 
          justifyContent: 'flex-end', 
          p: 1,
          opacity: 0.7,
          transform: 'translateY(4px)',
          transition: 'all 0.3s ease',
        }}
      >
        <IconButton
          size="small"
          onClick={() => onEdit(achievement)}
          sx={{
            color: cardColor,
            '&:hover': {
              background: `${cardColor}15`,
              transform: 'scale(1.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <EditIcon />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => onDelete(achievement.id)}
          sx={{
            color: '#FF6B6B',
            '&:hover': {
              background: '#FF6B6B15',
              transform: 'scale(1.1)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
};

export default AchievementCard; 