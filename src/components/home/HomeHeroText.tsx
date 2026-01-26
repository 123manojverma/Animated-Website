import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] pt-5 text-center -mt-5'>
            <div className='text-[8vw] tracking-wider flex justify-center items-center uppercase leading-[8vw]'>THE SPARK FOR</div>
            <div className='text-[8vw] tracking-wider flex items-center justify-center uppercase leading-[8vw] h-'>ALL 
                <div className='h-[7vw] w-[15vw] rounded-full -mt-5 overflow-hidden'>{<Video />}</div>
                 THINGS</div>
            <div className='tracking-wider text-[8vw] flex justify-center items-center uppercase leading-[8vw]'>CREATIVE</div>
        </div>
    )
}

export default HomeHeroText