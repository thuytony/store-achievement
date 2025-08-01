import React, { useState } from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Chip,
  Stack,
  Typography,
  Alert,
  Paper,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import {
  setSearchTerm,
  setSortBy,
  setSortOrder,
  setFilterTags,
  addAchievement,
  updateAchievement,
  deleteAchievement,
} from '../store/achievementsSlice';
import { sortAchievements, filterAchievements, getAllTags } from '../utils/helpers';
import AchievementCard from './AchievementCard';
import AchievementForm from './AchievementForm';
import Statistic from './Statistic';
import DemoDataLoader from './DemoDataLoader';
import { Achievement } from '../types/achievement';

const AchievementList: React.FC = () => {
  const dispatch = useDispatch();
  const {
    achievements,
    searchTerm,
    sortBy,
    sortOrder,
    filterTags,
  } = useSelector((state: RootState) => state.achievements);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | undefined>();

  const allTags = getAllTags(achievements);
  const filteredAchievements = filterAchievements(achievements, searchTerm, filterTags);
  const sortedAchievements = sortAchievements(filteredAchievements, sortBy, sortOrder);

  const handleAddAchievement = (achievement: Achievement) => {
    if (editingAchievement) {
      dispatch(updateAchievement(achievement));
    } else {
      dispatch(addAchievement(achievement));
    }
    setEditingAchievement(undefined);
  };

  const handleEditAchievement = (achievement: Achievement) => {
    setEditingAchievement(achievement);
    setIsFormOpen(true);
  };

  const handleDeleteAchievement = (id: string) => {
    dispatch(deleteAchievement(id));
  };

  const handleTagFilter = (tag: string) => {
    if (filterTags.includes(tag)) {
      dispatch(setFilterTags(filterTags.filter(t => t !== tag)));
    } else {
      dispatch(setFilterTags([...filterTags, tag]));
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography 
          variant="h4" 
          gutterBottom
          sx={{
            fontWeight: 600,
            mb: 3,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          My Achievements
        </Typography>
        <Button 
          onClick={() => setIsFormOpen(true)}
          startIcon={<AddIcon />}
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
          {'Add Achievement'}
        </Button>
      </Box>

      {/* Demo Data Loader */}
      <DemoDataLoader />

      {/* Statistics */}
      <Statistic />

      {/* Search and Filters */}
      <Paper 
        sx={{ 
          p: 3, 
          mb: 3,
          borderRadius: 3,
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
          border: '1px solid #dee2e6',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        }}
      >
        <Stack spacing={3}>
          {/* Search Section */}
          <Box>
            <Typography 
              variant="subtitle1" 
              sx={{ 
                mb: 2, 
                fontWeight: 600,
                color: '#495057',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              Search & Filter
            </Typography>
            <TextField
              label="Search achievements"
              value={searchTerm}
              onChange={(e) => dispatch(setSearchTerm(e.target.value))}
              fullWidth
              size="small"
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
          
          {/* Sort Controls */}
          <Box>
            <Typography 
              variant="subtitle2" 
              sx={{ 
                mb: 2, 
                fontWeight: 600,
                color: '#495057',
              }}
            >
              Sort Options
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <FormControl 
                size="small" 
                sx={{ 
                  minWidth: 140,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover': {
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#667eea',
                      },
                    },
                  },
                }}
              >
                <InputLabel>Sort by</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort by"
                  onChange={(e) => dispatch(setSortBy(e.target.value as 'date' | 'title' | 'time'))}
                >
                  <MenuItem value="date">Date</MenuItem>
                  <MenuItem value="title">Title</MenuItem>
                  <MenuItem value="time">Time</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl 
                size="small" 
                sx={{ 
                  minWidth: 140,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover': {
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#667eea',
                      },
                    },
                  },
                }}
              >
                <InputLabel>Order</InputLabel>
                <Select
                  value={sortOrder}
                  label="Order"
                  onChange={(e) => dispatch(setSortOrder(e.target.value as 'asc' | 'desc'))}
                >
                  <MenuItem value="asc">Ascending</MenuItem>
                  <MenuItem value="desc">Descending</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>
          
          {/* Tags Filter */}
          {allTags.length > 0 && (
            <Box>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  mb: 2, 
                  fontWeight: 600,
                  color: '#495057',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                Filter by Tags
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {allTags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    onClick={() => handleTagFilter(tag)}
                    color={filterTags.includes(tag) ? 'primary' : 'default'}
                    variant={filterTags.includes(tag) ? 'filled' : 'outlined'}
                    size="small"
                    sx={{
                      borderRadius: 2,
                      fontWeight: 500,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      },
                      '&.MuiChip-filled': {
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        color: 'white',
                      },
                      '&.MuiChip-outlined': {
                        borderColor: '#667eea',
                        color: '#667eea',
                        '&:hover': {
                          background: '#667eea15',
                        },
                      },
                    }}
                  />
                ))}
              </Box>
            </Box>
          )}
        </Stack>
      </Paper>

      {/* Results count */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {sortedAchievements.length} of {achievements.length} achievements
      </Typography>

      {/* Achievements Grid */}
      {sortedAchievements.length === 0 ? (
        <Alert severity="info">
          {achievements.length === 0 
            ? 'No achievements yet. Add your first achievement to get started!'
            : 'No achievements match your search criteria.'
          }
        </Alert>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 3 }}>
          {sortedAchievements.map((achievement) => (
            <Box key={achievement.id}>
              <AchievementCard
                achievement={achievement}
                onEdit={handleEditAchievement}
                onDelete={handleDeleteAchievement}
              />
            </Box>
          ))}
        </Box>
      )}

      {/* Achievement Form Dialog */}
      <AchievementForm
        open={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingAchievement(undefined);
        }}
        onSubmit={handleAddAchievement}
        achievement={editingAchievement}
      />
    </Box>
  );
};

export default AchievementList; 