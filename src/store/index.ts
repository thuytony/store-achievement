import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import achievementsReducer from './achievementsSlice';

const persistConfig = {
  key: 'myAchieve',
  storage,
  whitelist: ['achievements'],
};

const persistedAchievementsReducer = persistReducer(persistConfig, achievementsReducer);

export const store = configureStore({
  reducer: {
    achievements: persistedAchievementsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 