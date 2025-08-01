import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';

interface StatisticCardProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  color: string;
}

const StatisticCard: React.FC<StatisticCardProps> = ({ icon, value, label, color }) => (
  <Card
    sx={{
      background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
      border: `1px solid ${color}30`,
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
        background: `linear-gradient(90deg, transparent, ${color}20, transparent)`,
        transition: 'left 0.5s',
      },
      '&:hover': {
        transform: 'translateY(-8px) scale(1.02)',
        boxShadow: `0 20px 40px ${color}40`,
        borderColor: color,
      },
    }}
  >
    <CardContent 
      sx={{ 
        textAlign: 'center',
        p: 3,
        position: 'relative',
        zIndex: 1,
      }}
    >
      <Box
        className="stat-icon"
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mb: 2,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '& .MuiSvgIcon-root': {
            fontSize: 48,
            color: `${color}95`,
          },
        }}
      >
        {icon}
      </Box>
      <Typography 
        className="stat-value"
        variant="h3" 
        component="div"
        sx={{
          fontWeight: 700,
          mb: 1,
          background: `linear-gradient(135deg, ${color}, ${color}80)`,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {value}
      </Typography>
      <Typography 
        variant="body2" 
        sx={{
          color: 'text.secondary',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          fontSize: '0.875rem',
        }}
      >
        {label}
      </Typography>
    </CardContent>
  </Card>
);

export default StatisticCard; 