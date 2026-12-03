import { useSelector } from 'react-redux';
export default function List({ itemsEnglish, itemsHebrew }) {
  const darkMode = useSelector((state) => state.settings.darkMode);
  const fontSize = useSelector((state) => state.settings.fontSize);
  const language = useSelector((state) => state.settings.language);
    return (    
        <>
        <ul style={{ backgroundColor: darkMode ? '#222' : '#eee', color: darkMode ? 'white' : 'black', fontSize: fontSize }}>
            {language === 'en' ? itemsEnglish.map((item, index) => <li key={index}>{item}</li>) : itemsHebrew.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        </>
    )
}