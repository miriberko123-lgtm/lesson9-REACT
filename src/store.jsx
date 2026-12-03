import { configureStore } from '@reduxjs/toolkit';
import settingsReducer from './settings/sliceSettings';
export const store = configureStore({
  reducer: {
    settings: settingsReducer },
});