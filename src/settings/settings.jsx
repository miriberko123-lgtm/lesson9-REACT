import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {changeLanguage, toggleDarkMode, changeFontSize, reset } from './sliceSettings.jsx';
export default function Settings() {
    const dispatch = useDispatch(); 
    const fontSize = useSelector((state) => state.settings.fontSize);
    const language = useSelector((state) => state.settings.language);
    const darkMode = useSelector((state) => state.settings.darkMode);
    const c = useSelector((state) => state.settings.counterValue);

  return (
    <div>
      <h1>Settings</h1>
      <p>This is the settings page.</p>
      <button onClick={() => dispatch(changeLanguage())}>{language === 'en' ? 'Hebrew' : 'English'}</button>
      <button onClick={() => dispatch(toggleDarkMode())}>{darkMode ? 'Light Mode' : 'Dark Mode'}</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <input type="range" min="10" max="30" value={fontSize} onChange={(e) => dispatch(changeFontSize(Number(e.target.value)))} />
    </div>
  );
}
