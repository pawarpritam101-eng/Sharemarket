import React from 'react'
import logo from '../assets/statlogo.png'
 
export default function Footer() {
  return (

    <div className=" bg-black text-white mt-10
    /* Mobile */ max-w-98 min-h-359 
   /* Tablet */ md:max-w-203 md:min-h-237
    /* Desktop */ lg:max-w-300 lg:min-h-171  " >
       {/*1 content */}
    <div className='relative text-white bg-linear-to-b from-[rgba(2,1,3,0)] to-[rgba(2,1,3,1)]  flex flex-col 
    lg:max-w-270 lg:h-140 mx-auto justify-center items-center border rounded-lg border-gray-600'>

     {/* TOP CENTER PANEL GLOW */}
 <div className="absolute inset-0 pointer-events-none z-0 flex justify-center">
   <div className="absolute inset-0 
  bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
  bg-size-[90px_90px] pointer-events-none" />
    <div
      className="absolute bottom-0 w-[120%] h-full blur-[180px]  opacity-70
        bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,_#9f7bff_10%,_#7c4dff_35%,_transparent_75%)] "/>
  </div>

  
    {/* AI Content */}
  <div className='flex justify-center item-center lg:max-w-110 h-35 max-w-100 '>
  <h3 className='font-medium lg:text-[56px] text-[36px] leading-14  text-center'>AI-driven SEO for everyone.</h3>
  </div> 
  <div className="lg:max-w-105 md:max-w-95 max-w-65 h-12 flex flex-col sm:flex-row gap-7 text-sm border rounded-xl p-2">
  {/* <div className="flex flex-col sm:flex-row gap-3 text-sm border rounded-xl p-2">  input-box */}
 <input className="flex-1 bg-transparent placeholder:text-gray-500 px-2 text-[16px] leading-6 font-normal outline-none " 
 placeholder="Your Email" type="text" name="search"/>
 <button className=" px-5 py-2 rounded-md text-black text-sm font-medium bg-gray-100">Join waitlist</button>
   {/* inputbox */}
 </div>  {/* AI Content */}

 {/* Tag-line*/}
 <div className='font-medium text-[16px] leading-7  text-gray-500 lg:mt-7 mt-20 text-center'>
  <p>No credit card required  <span className='ml-4'> 7-days free trial</span> </p>   
 </div>  {/* Tag-line*/}
 </div>    {/* 1st content*/}



 {/*Footer*/}
<footer className=" border-gray-700 border-t mt-10">

  <div className=" lg:max-w-full md:max-w-210 max-w-100  px-12 py-11 flex flex-col md:flex-row lg:gap-120 md:gap-40
  border border-gray-700">  {/*all content */}

    <div className='flex md:flex-col flex-row items-center justify-between gap-6 md:px-4 md:min-h-100
    '> {/*left card */}
         <img src={logo} className='h-12 w-35 ' alt='logo'></img> 

     {/* Social Icons */}
       <div className="flex text-gray-500  gap-6  ">
        <i className="fa-brands fa-x-twitter"></i>
        <i className="fa-brands fa-instagram"></i>
        <i className="fa-brands fa-youtube"></i>
      </div>  
    </div> {/*left card */}
    {/*right card */}
    <div className='grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 mt-10 md:mt-0'> {/*right card */}
      {/* Products */}
  <div className='flex flex-col w-40'> 
    <h2 className='font-medium text-[13px] leading-7 mb-4'>Product</h2>
    <ul className="space-y-4 text-[13px] text-gray-500 font-normal leading-7">
      <li> Features </li>
      <li>Integration </li>
      <li>Updates </li>
      <li>FAQ</li>
       <li>Pricing</li>
    </ul>
</div>         {/* Products */}
   {/*Company */}
   <div className='flex flex-col  w-40'> 
    <h2 className='font-medium text-[13px] leading-7 mb-4'>Company</h2>
    {/* Features */}
  <ul className="space-y-4 text-[13px]  text-gray-500 font-normal leading-7">
      <li>About </li>
      <li>Blog </li>
      <li>Careers </li>
      <li>Manifesto </li>
      <li>Press</li>
      <li>Contract</li>
    </ul>
</div>       {/* Company */}
   {/*Resources*/}
  <div className='flex flex-col  w-40'> 
    <h2 className='font-medium text-[13px] leading-7 mb-4'>Resources</h2>
    <ul className="space-y-4 text-[13px]  text-gray-500 font-normal leading-7">
      <li>Examples</li>
      <li>Community</li>
      <li>Guides</li>
      <li>Docs</li>
       <li>Props</li>
    </ul>
</div>       {/*Resources*/}
 {/*Legal */}
  <div className='flex flex-col  w-40'>   
    <h2 className='font-medium text-[13px] leading-7 mb-4'>Legal</h2>
    {/* Features */}
    <ul className="space-y-4 text-[13px]  text-gray-500 font-normal leading-7">
      <li>Privacy</li>
      <li>Terms</li>
      <li>Security</li>
        </ul>
</div>

</div> {/*right card */}
</div>  {/*all content */}
 </footer>     {/* Footer */}
 </div>  //allcontainer
   
      
   
  )
}

