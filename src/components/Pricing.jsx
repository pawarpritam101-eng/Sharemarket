import React from 'react'

export default function Pricing() {
  return (
    <div className=' bg-linear-to-b from-[rgba(86,41,157,0)] to-[rgba(2,1,3,1)] mt-25 text-white
     /* Mobile */ max-w-98  
   /* Tablet */ md:max-w-203  md:flex-row  
    /* Desktop */ lg:max-w-300 lg:min-h-171  '>
      
       <div className=" mx-auto space-y-12 md:w-120 lg:h-15 w-70 h-15 ">
         <h2 className='font-medium text-[56px] lg:text-[56px] leading-8 text-center'>Pricing</h2>
   <p className='font-normal lg:text-[25px]  leading-7 text-center '>Choose the right plan to meet your SEO needs and start optimizing today.</p>
       </div>
  

  <div className="w-20 h-10 mx-auto mt-35 flex  ">
  <button className="w-10 h-6 flex items-center rounded-full bg-[#8B5CF6] px-0.5 shrink-0">
  <span className="w-5 h-5 bg-white rounded-full shadow translate-x-4" />
  </button>

  <span className="text-[16px] text-gray-400 font-medium px-2"> dsad </span>
</div> {/* toggle */} 

{/* pricing features */} 

<div className=" mx-auto grid grid-cols-1 md:grid-cols-3 mt-10 
lg:max-w-240   md:max-w-200 max-w-100   place-items-center lg:gap-30">
   {/* 1 Column*/}  
  <div className="lg:w-80 h-125 w-60 rounded-xl border border-gray-600 bg-transparent p-6 flex flex-col ">
    {/* Header */}
    <h2 className="font-medium text-[24px] leading-8 text-white">
      Pricing
    </h2>
    <p className="mt-2 font-normal text-[16px] text-gray-400">
      $29/mo
    </p>
    {/* Divider */}
    <hr className="my-6 border-gray-700" />
    {/* Features */}
    <ul className="space-y-4 text-[16px] text-white">
      <li className="flex items-center gap-2"> ✓ Keyword optimization </li>
      <li className="flex items-center gap-2">✓ Automated meta tags </li>
      <li className="flex items-center gap-2">✓ SEO monitoring </li>
      <li className="flex items-center gap-2">✓ Monthly reports</li>
    </ul>
    {/* Button */}
   <button className="mt-auto h-12 rounded-lg border border-gray-700 bg-neutral-900 text-white 
   shadow-[inset_0_0_12px_rgba(96,165,250,0.6)] hover:shadow-[inset_0_0_18px_rgba(96,165,250,0.8)] transition">
  Join waitlist
</button>
</div>  {/* 1 column */}

   

{/* 2 Column*/} 
<div className="relative lg:w-80 h-125 w-60 rounded-xl border border-purple-400/30 
bg-linear-to-b from-black via-[#12081f] to-[#2b135a]
p-6 flex flex-col z-10 overflow-hidden ">

    {/* Header */}
    <h2 className="font-medium text-[24px] leading-8 text-white">Pricing</h2>
    <p className="mt-2 font-normal text-[16px] text-gray-400">$29/mo</p>
    {/* Divider */}
    <hr className="my-6 border-gray-700" />
    {/* Features */}
    <ul className="space-y-4 text-[16px] text-white">
      <li className="flex items-center gap-2"> ✓ Keyword optimization </li>
      <li className="flex items-center gap-2">✓ Automated meta tags </li>
      <li className="flex items-center gap-2">✓ SEO monitoring </li>
      <li className="flex items-center gap-2">✓ Monthly reports</li>
    </ul>
    {/* Button */}
   <button className="mt-auto h-12 rounded-lg border border-gray-700 bg-neutral-900 text-white 
   shadow-[inset_0_0_12px_rgba(96,165,250,0.6)] hover:shadow-[inset_0_0_18px_rgba(96,165,250,0.8)] transition">
  Join waitlist
</button>

{/* effect */}
 <div className="absolute -bottom-18 left-1/2 -translate-x-1/2 w-120 h-40 bg-purple-600/60 blur-[90px]" />
 {/* Grid overlay */}
  <div className="absolute inset-0 
  bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
  bg-size-[40px_40px] pointer-events-none" />
   <div className=" bg-purple-500/40  blur-[100px] z-10 rounded-lg"/>
   

  
</div>   {/* 2 column */}


{/* 3 Column*/} 
  <div className="lg:w-80 h-125 w-60 rounded-xl border border-gray-600 bg-transparent p-6 flex flex-col">
    {/* Header */}
    <h2 className="font-medium text-[24px] leading-8 text-white">
      Pricing
    </h2>
    <p className="mt-2 font-normal text-[16px] text-gray-400">
      $29/mo
    </p>
    {/* Divider */}
    <hr className="my-6 border-gray-700" />
    {/* Features */}
    <ul className="space-y-4 text-[16px] text-white">
      <li className="flex items-center gap-2"> ✓ Keyword optimization </li>
      <li className="flex items-center gap-2">✓ Automated meta tags </li>
      <li className="flex items-center gap-2">✓ SEO monitoring </li>
      <li className="flex items-center gap-2">✓ Monthly reports</li>
    </ul>
    {/* Button */}
   <button className="mt-auto h-12 rounded-lg border border-gray-700 bg-neutral-900 text-white 
   shadow-[inset_0_0_12px_rgba(96,165,250,0.6)] hover:shadow-[inset_0_0_18px_rgba(96,165,250,0.8)] transition">
  Join waitlist
</button>
</div>       {/* 3 column */}
</div>    {/*Pricing Feature*/}

</div> // allcontent

 
  )
}

