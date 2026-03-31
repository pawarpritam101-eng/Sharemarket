import React from 'react'
import App from '../assets/appwide.png'

export default function Header() {
  return (
    <section className="bg-black text-white overflow-hidden
    /* Mobile */ max-w-98  min-h-195
   /* Tablet */ md:max-w-203  md:flex-row  
    /* Desktop */ lg:max-w-300 md:min-h-270 ">
      
      {/* Wrapper */}
      <div className="max-w-7xl mx-auto px-4 pt-24 text-center">
  

        {/* Badge */}
        <div className="flex justify-center items-center">
          <div className="inline-flex items-center gap-3 border border-gray-700 rounded-full px-5 py-2 text-sm">
            <span className="bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">
              NEW
            </span>
            Latest integration just arrived
          </div>
        </div>

        {/* Heading */}
        <h1 className=" mt-10 text-[40px] sm:text-[56px] lg:text-[82px] leading-tight font-medium">
          Boost your <br/>
          <span className="bg-linear-to-b from-white to-[#763f9a] bg-clip-text text-transparent">
            rankings with AI.
          </span>
        </h1>

        {/* Description */}
        <p className="w-140 mt-6 text-[16px] sm:text-[18px] lg:text-[20px] text-gray-200 max-w-3xl mx-auto leading-8">
          Elevate your site’s visibility effortlessly with AI, where smart technology meets user-friendly SEO tools.
        </p>

        {/* Button */}
        <div className="mt-10 flex justify-center">
          <div className="rounded-lg border-2 border-gray-500 p-2">
            <button className="bg-white text-black px-6 py-2.5 rounded-lg text-[15px] font-medium ">
              Start for free
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="relative mt-20 flex justify-center">

          {/* Glow */}
          
<div className="absolute inset-0 flex justify-center -top-20 pointer-events-none">
  <div className='w-full h-150   blur-[170px]    opacity-120
    bg-[radial-gradient(circle_at_top,_#9f7bff_0%,_#7c4dff_40%,_transparent_70%)] '/>
</div>

   {/* Image */}
          <div className="absolute z-10  lg:w-220 md:max-w-203 max-w-98 rounded-xl border border-white/10 bg-black/60 overflow-hidden">
            <img src={App} alt="App Preview" className=" h-auto object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  )
}
