import { useState } from 'react'
import Settings from './settings/settings.jsx'
import Image from './common/Image.jsx'
import './App.css'
import Button from './common/Button.jsx'
import myImage from './assets/img.png'
import List from './common/List.jsx'
function App() {
  return (
    <>
     <Settings />
     <Button hebrewText="לחצי כאן" englishText="Click here" onClick={() => alert('hi')} />
     <Image src={myImage} altEnglish="Placeholder Image" altHebrew="תמונה לדוגמה" />
     <List itemsEnglish={['Item 1', 'Item 2', 'Item 3']} itemsHebrew={['פריט 1', 'פריט 2', 'פריט 3']} />
    </>
  )
}

export default App
