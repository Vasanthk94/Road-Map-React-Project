import React, { useState } from 'react'
import Header from './Components/Header'
import RoadMapForm from './Components/RoadMapForm'
import RoadMapList from './Components/RoadMapList'

const App = () => {
  const [roadmap,setRoadmap]=useState([])
  const[dark,setDark]=useState(false)
  const[xp,setXp]=useState(0)
  return (
    <div className={dark?"bg-gray-900 text-white min-h-screen":"bg-gray-100 text-black min-h-screen"}>
      <div className='max-w-3xl mx-auto p-8'>
        <Header dark={dark} setdark={setDark} xp={xp}/>
        <RoadMapForm setRoadmap={setRoadmap}/>
        <RoadMapList roadmap={roadmap} setRoadmap={setRoadmap} setXp={setXp}/>
        
      </div>
    </div>
  )
}

export default App