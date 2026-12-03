import { useSelector } from 'react-redux';
export default function Image   ({  src,altEnglish, altHebrew}) {
  const language = useSelector((state) => state.settings.language);
  const darkMode = useSelector((state) => state.settings.darkMode);
  return (
    <div style={{border: darkMode ? '10px solid #555' : '10px solid #ccc'}}>
     <img src={src} alt={language === 'en' ? altEnglish : altHebrew} />
    </div>
  );
}