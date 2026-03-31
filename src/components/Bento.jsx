  import React from 'react'
  import Ring from '../assets/holocylinder.png'
  import Cone from '../assets/holoconus.png'
  import Right_side from '../assets/right_side.jpeg'
  import left_side from '../assets/secondcard.png'


  export default  function Bento() {
    return (
      <div className='bg-black mt-32 max-w-full lg:px-0'>
    <p className='  mx-auto max-w-2xl text-center border-0 font-medium text-[26px] lg:text-[32px] leading-9'>Harness the power of AI, making search engine optimization intuitive and effective for all skill levels.</p>
    
      {/* First-card */}
    <div className='py-16 flex justify-center '>
        <div className="flex flex-col md:flex-col lg:flex-row gap-4 w-full max-w-300">
        {/* left-card */}
   <div className=" w-full lg:w-90 h-auto lg:h-100 rounded-2xl 
   border border-white/10 bg-black p-6 flex flex-col justify-between">
          <img src={Ring} alt="Holocyclinder" className='w-52 mx-auto mt-4'/>
          {/* left-card text */}
          <div>
        <h3 className='text-white font-small text-[16px] leading-8'>SEO goal setting</h3>
        <p className='font-medium text-[16px] leading-7 text-gray-400 mt-2'>
          Helps you set and achieve SEO<br/> goals with guided assistance.</p>
          </div>  {/* left-card text */}
        </div> {/* left-card */}

        {/* Right-card */}
         <div className="relative w-full lg:w-190 h-65 sm:h-80 lg:h-100 rounded-2xl overflow-hidden border border-black ">
        <img src={Right_side} alt="right_side"  
        className='absolute inset-0 w-full h-full object-cover opacity-100' />
        <div className='absolute inset-0 bg-black/60'></div>
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2
        w-210 h-75 bg-[#5b2aa8]/70 blur-[90px] pointer-events-none z-1" />

          <div className="relative z-10 p-8 h-full flex items-end">
              <div>
                <h3 className="text-white font-semibold text-lg">
                  User-friendly dashboard
                </h3>
                <p className="text-gray-300 text-[16px] mt-2 max-w-md leading-7 font-medium">
                  Perform complex SEO audits and<br/>optimizations with a single click.
                </p>
              </div>
            </div> {/* content */}

        </div> {/* right-side */}
      </div> {/*left + right-side */}

    </div> {/*First-card */}

      {/* Second-card */}
    <div className='py-1 flex justify-center  '>
   <div className="flex flex-col md:flex-col lg:flex-row gap-1 w-full max-w-300 ">
        {/* left-card */}
     <div className="relative w-full lg:w-170 h-65 sm:h-80 lg:h-100 rounded-2xl overflow-hidden border border-black order-1 lg:order-1">
        <img src={left_side} alt="left_side"  
        className='absolute inset-15 w-420 h-[30%] object-cover sm:w-48 ' />
        <div className='absolute inset-0 bg-black/60'></div>
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2
        w-210 h-75 bg-[#5b2aa8]/50 blur-[70px] pointer-events-none z-2" />

          <div className=" relative w-full lg:w-190
            h-full sm:h-80 lg:h-100 z-22 p-8 flex items-end">
              <div>
                <h3 className="text-white font-semibold text-lg">
                  User-friendly dashboard
                </h3>
                <p className="text-gray-300 text-[16px] mt-2 max-w-md leading-7 font-medium">
                  Perform complex SEO audits and<br/>optimizations with a single click.
                </p>
              </div>
            </div> {/* content */}

        </div> {/* left-side */}

        {/* right-card */}
<div className="w-full lg:w-90 h-auto lg:h-100 rounded-2xl border
 border-white/10 bg-black p-6 flex flex-col justify-between order-1 lg:order-1">
          <img src={Cone} alt="Holocyclinder" className='w-52 mx-auto mt-4 sm:w-48'/>
          {/* right-card text */}
          <div>
        <h3 className='text-white font-small text-[16px] leading-8'>SEO goal setting</h3>
        <p className='font-medium text-[16px] leading-7 text-gray-400 mt-2'>
          Helps you set and achieve SEO<br/> goals with guided assistance.</p>
          </div>  {/* right-card text */}
        </div> {/* right-card */}

      </div> {/*left + right-side */}

    </div> {/*First-card */}
      </div>
    )
  }

