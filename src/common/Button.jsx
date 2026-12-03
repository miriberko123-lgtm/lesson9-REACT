
import { useSelector } from 'react-redux';


export default function Button({ onClick, englishText, hebrewText}) {
  const darkMode = useSelector((state) => state.settings.darkMode);
  const fontSize = useSelector((state) => state.settings.fontSize);
  const language = useSelector((state) => state.settings.language);

  return (
    <button style={{ backgroundColor: darkMode ? '#222' : '#eee', color: darkMode ? 'white' : 'black', fontSize: fontSize }} onClick={onClick}>
        {language === 'en' ? englishText : hebrewText}
    </button>
  );
}