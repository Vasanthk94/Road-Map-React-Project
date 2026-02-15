import React from 'react'

const Header = ({dark,setdark,xp}) => {
  return (
    <div className='flex justify-between items-center mb-8'>
        <h1 className='text-3xl font-bold'>ROADMAP GENERATOR</h1>
        <div className='flex items-center gap-4'>
            <p className='font-semibold'>XP:{xp}</p>
            <button onClick={()=>{setdark(!dark)}} className='bg-blue-500 text-white px-4 py-2 rounded'>Toogle Mode</button>
        </div>
    </div>
  )
}

export default Header