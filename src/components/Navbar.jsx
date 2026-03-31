import React from 'react'
import logo from '../assets/logo.png'


export default function Navbar() {
  return (
    <header className='bg-black border border-black max-w-full text-white z-50'>
      <nav className="lg:max-w-full md:max-w-210 max-w-95 h-17 mx-auto flex  md:justify-center justify-between items-center md:gap-19 ">
        {/* image */}
        <img src={logo} className='h-9.5 mr-3' alt='logo'/>
     
           {/* navbar */}
         <ul className="hidden md:flex items-center gap-8  w-130 px-6 py-2   
         border rounded-lg border-gray-700 bg-black/40 backdrop-blur-md">
         {/* <ul className="flex flex-col mt-4 font-medium border rounded-full border-gray-900 py-2 px-2 lg:flex-row lg:space-x-8 lg:mt-0"> */}
        <li><a href="#features" className="hover:text-purple-400 transition"> Features </a></li>
        <li><a href="#features" className="hover:text-purple-400 transition"> Developers </a></li>
        <li><a href="#features" className="hover:text-purple-400 transition"> Company </a></li>
        <li><a href="#features" className="hover:text-purple-400 transition"> Blog </a></li>
        <li><a href="#features" className="hover:text-purple-400 transition">Changelog </a></li>  
        </ul>
        {/* </div>  */}

        {/* button */}
          <div className="flex items-center gap-2">
  <div className="w-30 h-7 border rounded-lg border-gray-700 order-2  ">
     <button className=" w-full h-full rounded-lg text-white text-sm font-medium 
 bg-[rgba(140,69,255,0.4)] ">
  <p className='w-full text-[14px] leading-7 font-normal color-[rgba(255,255,255,1)] '>Join waitlist</p>
</button>
</div>
 <button className="md:hidden text-white order-2 ml-2 px-2">
            <i className="fa-solid fa-bars "></i>
          </button>
          </div>

   
             
      </nav>
    </header>
    
  )
}
