import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
} from '@mui/material';
import {
  Thermostat as ThermostatIcon,
  Opacity as HumidityIcon,
} from '@mui/icons-material';

interface WeatherDisplayProps {
  temperature?: number;
  humidity?: number;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
  temperature,
  humidity,
}) => {
  if (temperature === undefined && humidity === undefined) {
    return null;
  }

  return (
    <Paper sx={{ p: 1, display: 'inline-block' }}>
      <Stack direction="row" spacing={1} alignItems="center">
        {temperature !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <ThermostatIcon fontSize="small" color="primary" />
            <Typography variant="caption">
              {temperature}°C
            </Typography>
          </Box>
        )}
        
        {humidity !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <HumidityIcon fontSize="small" color="primary" />
            <Typography variant="caption">
              {humidity}%
            </Typography>
          </Box>
        )}
      </Stack>
    </Paper>
  );
};

export default WeatherDisplay; 