import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Chip,
  Stack,
  Typography,
  Alert,
  IconButton,
} from '@mui/material';
import {
  Close as CloseIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Achievement, AchievementFormData } from '../types/achievement';
import { generateId } from '../utils/helpers';
import { fetchWeatherDataForDate } from '../services/weatherService';

interface AchievementFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (achievement: Achievement) => void;
  achievement?: Achievement;
}

const AchievementForm: React.FC<AchievementFormProps> = ({
  open,
  onClose,
  onSubmit,
  achievement,
}) => {
  const [formData, setFormData] = useState<AchievementFormData>({
    title: '',
    description: '',
    dateAchieved: new Date().toISOString().split('T')[0],
    timeOfAchievement: new Date().toTimeString().slice(0, 5),
    tags: [],
  });
  const [newTag, setNewTag] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (achievement) {
      setFormData({
        title: achievement.title,
        description: achievement.description,
        dateAchieved: achievement.dateAchieved,
        timeOfAchievement: achievement.timeOfAchievement,
        tags: achievement.tags,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        dateAchieved: new Date().toISOString().split('T')[0],
        timeOfAchievement: new Date().toTimeString().slice(0, 5),
        tags: [],
      });
    }
    setError('');
  }, [achievement, open]);

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (!formData.description.trim()) {
      setError('Description is required');
      return;
    }

    try {
      // Fetch weather data for the achievement date
      const weatherData = await fetchWeatherDataForDate(formData.dateAchieved);
      
      const newAchievement: Achievement = {
        id: achievement?.id || generateId(),
        ...formData,
        temperature: weatherData?.temperature,
        humidity: weatherData?.humidity,
        createdAt: achievement?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      onSubmit(newAchievement);
      onClose();
    } catch (error) {
      setError('Failed to fetch weather data. Please try again.');
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          },
        },
      }}
    >
      <DialogTitle 
        sx={{ 
          pb: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: '12px 12px 0 0',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {achievement ? 'Edit Achievement' : 'Add New Achievement'}
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{ 
            color: 'white',
            '&:hover': {
              background: 'rgba(255,255,255,0.1)',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ p: 3 }}>
        <Stack spacing={3}>
          {error && (
            <Alert 
              severity="error"
              sx={{
                borderRadius: 2,
                '& .MuiAlert-icon': {
                  color: '#d32f2f',
                },
              }}
            >
              {error}
            </Alert>
          )}
          
          <Box>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                mb: 1, 
                fontWeight: 600,
                color: '#495057',
                mt: 1,
              }}
            >
              Title *
            </Typography>
            <TextField
              placeholder="Enter achievement title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              fullWidth
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                  },
                  '&.Mui-focused': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                  },
                },
              }}
            />
          </Box>
          
          <Box>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                mb: 1, 
                fontWeight: 600,
                color: '#495057',
              }}
            >
              Description *
            </Typography>
            <TextField
              placeholder="Describe your achievement"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              fullWidth
              multiline
              rows={3}
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  '&:hover': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                  },
                  '&.Mui-focused': {
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#667eea',
                    },
                  },
                },
              }}
            />
          </Box>
          
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  mb: 1, 
                  fontWeight: 600,
                  color: '#495057',
                }}
              >
                Date & Time
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <DatePicker
                  label="Date Achieved"
                  value={new Date(formData.dateAchieved)}
                  onChange={(date) => {
                    if (date) {
                      setFormData(prev => ({
                        ...prev,
                        dateAchieved: date.toISOString().split('T')[0],
                      }));
                    }
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      sx: {
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#667eea',
                            },
                          },
                        },
                      },
                    },
                  }}
                />
                
                <TimePicker
                  label="Time of Achievement"
                  value={new Date(`2000-01-01T${formData.timeOfAchievement}`)}
                  onChange={(time) => {
                    if (time) {
                      setFormData(prev => ({
                        ...prev,
                        timeOfAchievement: time.toTimeString().slice(0, 5),
                      }));
                    }
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      sx: {
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#667eea',
                            },
                          },
                        },
                      },
                    },
                  }}
                />
              </Box>
            </Box>
          </LocalizationProvider>
          
          <Box>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                mb: 2, 
                fontWeight: 600,
                color: '#495057',
              }}
            >
              Tags
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <TextField
                size="small"
                placeholder="Add a tag"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={handleKeyPress}
                sx={{ 
                  flexGrow: 1,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover': {
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#667eea',
                      },
                    },
                  },
                }}
              />
              <Button 
                variant="outlined" 
                onClick={handleAddTag}
                startIcon={<AddIcon />}
                sx={{
                  borderRadius: 2,
                  borderColor: '#667eea',
                  color: '#667eea',
                  '&:hover': {
                    background: '#667eea15',
                    borderColor: '#667eea',
                  },
                }}
              >
                Add
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {formData.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => handleRemoveTag(tag)}
                  deleteIcon={<DeleteIcon />}
                  sx={{
                    borderRadius: 2,
                    fontWeight: 500,
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    '& .MuiChip-deleteIcon': {
                      color: 'white',
                      '&:hover': {
                        color: '#ffebee',
                      },
                    },
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                    },
                    transition: 'all 0.2s ease',
                  }}
                />
              ))}
            </Box>
          </Box>
        </Stack>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button 
          onClick={onClose}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
          }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained"
          sx={{
            borderRadius: 2,
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            textTransform: 'none',
            fontWeight: 600,
            px: 3,
            '&:hover': {
              background: 'linear-gradient(135deg, #5a6fd8, #6a4190)',
              transform: 'translateY(-1px)',
              boxShadow: '0 8px 16px rgba(102, 126, 234, 0.3)',
            },
            transition: 'all 0.2s ease',
          }}
        >
          {achievement ? 'Update' : 'Add Achievement'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AchievementForm; 