import React, { useState } from 'react'

const RoadMapForm = ({setRoadmap}) => {
  const[input,setInput]=useState("")
  const[custom,setCustom]=useState("")
 const generateRoadMap=()=>{
  if(!input)
    return;
  const data={
    react:["JSX","Components","Props","States","Hooks","Router"],
    web:["HTML","CSS","Java Script","React","Tailwind"],
    java:["OOPs","Collection","Thread","Exception Handeling","Spring Boot","JDBC","Hibernate"],
    ai:["Python","Machine Learning","Deep Learning"]
  }
  const key=input.toLowerCase();
  const result=data[key]||["Introduction","Basics","Intermediate","Advanced"]
  const formatted=result.map(topic=>({name:topic,completed:false}))
  setRoadmap(formatted)
  setInput("")
 }
 const addCustomTopic=()=>{
  if(!custom)
    return;
  setRoadmap((prev)=>[...prev,{name:custom,completed:false}])
  setCustom("")
 }
  return (
    <div className="flex flex-col gap-3 mb-6">

      <div className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter course"
          className="border p-3 flex-1 rounded text-black" />

        <button
          onClick={generateRoadMap}
          className="bg-purple-500 text-white px-6 rounded">
          Generate
        </button>
      </div>

      <div className="flex gap-3">
        <input
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          placeholder="Add custom topic"
          className="border p-3 flex-1 rounded text-black"/>

        <button
          onClick={addCustomTopic}
          className="bg-green-500 text-white px-6 rounded">
          Add Topic
        </button>
      </div>

    </div>
  );
};

export default RoadMapForm