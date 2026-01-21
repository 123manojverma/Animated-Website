import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] pt-5 text-center'>
            <div className='text-[9.5vw] flex justify-center items-center uppercase leading-[10vw]'>THE SPARK FOR</div>
            <div className='text-[9.5vw] flex items-center justify-center uppercase leading-[10vw] h-'>ALL 
                <div className='h-[10vw] rounded-full -mt-5 overflow-hidden'>{<Video />}</div>
                 THINGS</div>
            <div className='text-[9.5vw] flex justify-center items-center uppercase leading-[10vw]'>CREATIVE</div>
        </div>
    )
}

export default HomeHeroText