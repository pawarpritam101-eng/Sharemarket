import React from 'react'
import Avatar from '../assets/avatar.png'

function Clients() {
  return (
    <div className='  mt-23 border border-gray-700 
   /* Mobile */ max-w-98  
   /* Tablet */ md:max-w-203  md:flex-row  
    /* Desktop */ lg:max-w-300 lg:min-h-171 lg:px-32  lg:py-18 '>
    <p className='text-[26px] lg:text-[56px] font-medium leading-17 text-center'>Our clients</p>
   
<p className=' font-normal text-[15px] lg:text-[20px] leading-8 text-center mt-8 max-w-110
  mx-auto'>Hear first hand how our solutions have boosted online success for users like you.</p>

<div className='relative flex gap-12   bg-black mt-12
   /* Desktop */ lg:max-w-270 lg:min-h-100 lg:px-6 lg:py-16
    /*Tablet */  md:max-w-203  md:min-h-90  md:flex-row 
    /* Mobile */max-w-98 px-2 py-25 flex-col mx-auto 
'>
   {/* TOP horizontal line */}
<span className="md:absolute top-25 left-0 w-full h-px bg-gray-700"></span>

{/* BOTTOM horizontal line */}
<span className="absolute top-86  left-0 w-full h-px bg-gray-700"></span>

{/* LEFT vertical line */}
<span className="absolute top-0 bottom-0 left-22 w-px h-1/2 bg-gray-700"></span>

{/* RIGHT vertical line */}
<span className="absolute top-0 bottom-0 left-79 w-px h-1/2 bg-gray-700"></span>

    
 <div className="w-60 h-60  bg-purple-500/40  blur-[100px] z-0 rounded-lg md:px-35"/>

      <img src={Avatar} className='absolute  md:ml-18 ml-22   w-55 h-60 md:mt-10 rounded-lg object-cover'  />
     
   
   <div className="max-w-95  text-center py-15 md:text-left md:mt-0  ">
      <p className='font-medium text-[23px] leading-9'>”This product has completely transformed how I manage my <br/>projects and deadlines”</p>
   
      <p className='font-medium text-[16px] leading-7'>Talia Taylor</p>
       <p className='font-medium text-[14px] leading-7 text-[rgba(255, 255, 255, 0.7)]'>Digital Marketing Director @ Quantum</p>
       </div>
    </div>      

        </div>
  )
}

export default Clients