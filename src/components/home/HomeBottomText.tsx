import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 '>
        <Link to={'/projects'} className='hover:border-green-400 hover:text-green-400 text-[5.5vw] border-3 border-white rounded-full px-10 uppercase leading-[7vw]'>Projects</Link>
        <Link to={'/agence'} className='hover:border-green-400 hover:text-green-400 text-[5.5vw] border-3 border-white rounded-full px-10 uppercase leading-[7vw]'>Agence</Link>
    </div>
  )
}

export default HomeBottomText