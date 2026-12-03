import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    language: 'en',
    darkMode: false,
    fontSize: 16,
}
const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    changeLanguage: (state) => {
      state.language = state.language === 'en' ? 'he' : 'en';
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    changeFontSize: (state, action) => {
      state.fontSize = action.payload;
    },
    reset: (state) => {
        state.language = initialState.language;
        state.darkMode = initialState.darkMode;
        state.fontSize = initialState.fontSize;
    },
 }
});

export const { changeLanguage, toggleDarkMode, changeFontSize, reset } = settingsSlice.actions;
export default settingsSlice.reducer;