import React from 'react';
import { Button, Alert, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { addAchievement } from '../store/achievementsSlice';
import { demoAchievements } from '../demo-data';

const DemoDataLoader: React.FC = () => {
  const dispatch = useDispatch();
  const { achievements } = useSelector((state: RootState) => state.achievements);

  const loadDemoData = () => {
    demoAchievements.forEach(achievement => {
      dispatch(addAchievement(achievement));
    });
  };

  if (achievements.length > 0) {
    return null;
  }

  return (
    <Box sx={{ mb: 3 }}>
      <Alert 
        severity="info" 
        action={
          <Button
          size="small"
          onClick={loadDemoData}
          variant="outlined"
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            px: 3,
            '&:hover': {
              transform: 'translateY(-1px)',
              boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          {'Load Demo Data'}
        </Button>
        }
      >
        No achievements yet. Click to load some demo achievements to get started!
      </Alert>
    </Box>
  );
};

export default DemoDataLoader; 