import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './Components/Navbar'
import Entry from './Components/entry'
import data from './data'

function App() {
  const [count, setCount] = useState(0)
  const entryElements = data.map((entry)=>{
    return(
      <Entry 
        //  img={entry.img}
        //  title={entry.title}
        //  country={entry.country}
        //  googleMapLink={entry.googleMapsLink}
        //  dates={entry.dates}
        //  text={entry.text}
        key={entry.id}
        entry={entry}
      />
    )
  })

  return (
    <>
      <NavBar/>
      {entryElements}
    </>
  )
}

export default App
