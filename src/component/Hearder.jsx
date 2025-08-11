import React from 'react'
import Logo from "../assets/images/logo.svg"

export default function Hearder({score}) {
  return (
    <div className='m-auto w-78 border-3 rounded-md border-[hsl(217,16%,45%)] px-2.5 pt-[11px] pb-2.5 flex justify-between md:w-176 md:px-6 md:pt-3.5 md:pb-4 md:rounded-2xl'>
        <img className='w-20 mx-2.5 mt-3.5 mb-2 md:w-40 md:mt-2.5 md:mx-1.5' src={Logo} alt="Rock Paper Scissors Logo" />
        <div className='px-6.5 pb-2 pt-2  bg-white flex flex-col items-center justify-center rounded-sm md:px-12'>
            <span className='text-[10px] text-[hsl(229,64%,46%)] tracking-wider md:text-[16px] md:tracking-[2px]'>SCORE</span>
            <span className='text-4xl font-bold md:text-6xl' >{score}</span>
        </div>
    </div>
  )
}
