import React from 'react'

const RoadMapList = ({ roadmap, setRoadmap, setXp }) => {

  if (!roadmap || roadmap.length === 0)
    return null
  const toggleComplete = (index) => {
    const updated = [...roadmap]
    updated[index].completed = !updated[index].completed
    setRoadmap(updated)
    const totalCompleted = updated.filter(item => item.completed).length
    setXp(totalCompleted * 10)
  }
  const deleteTopic = (index) => {
    const updated = roadmap.filter((_, i) => i !== index)
    setRoadmap(updated)

    const totalCompleted = updated.filter(item => item.completed).length
    setXp(totalCompleted * 10)
  }

  const progress =
    (roadmap.filter(item => item.completed).length / roadmap.length) * 100

  return (
    <div className='bg-white text-black p-6 rounded shadow mt-6'>
      <h2 className='text-xl font-bold mb-4'>Generated Roadmap</h2>
      <div className='mb-4'>
        <div className='w-full bg-gray-300 h-3 rounded'>
          <div className='bg-green-500 h-3 rounded' style={{ width: `${progress}%` }}>
          </div>
        </div>
        <p className='text-sm mt-2'>
          Progress: {Math.round(progress)}%
        </p>
      </div>

      <ul className='space-y-2'>
        {roadmap.map((item, index) => (
          <li key={index} className='flex items-center gap-3 border p-2 rounded justify-between'>
            <div className='flex items-center gap-3'>
              <input
                type="checkbox"
                checked={item.completed || false}
                onChange={() => toggleComplete(index)} className='w-4 h-4 cursor-pointer' />
              <span className={item.completed ? "line-through" : ""}>
                {item.name}
              </span>
            </div>
            <button onClick={() => deleteTopic(index)} className='bg-red-500 text-white px-2 rounded'>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default RoadMapList
