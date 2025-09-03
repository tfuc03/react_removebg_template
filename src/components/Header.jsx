import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='flex items-center justify-between max-sm:flex-col-reverse gap-y-10 px-4 mt-10 lg:px-44 sm:mt-20'>
      {/* Left */}
        <div>
            <h1 className='text-4xl xl:text-5xl 2xl:text-6xl font-bold text-neutral-700 leading-tight'>Remove image <br className='max-md:hidden'/> 
            <span className='bg-gradient-to-r from-[#03012C] to-[#009FFD] bg-clip-text text-transparent'>background</span> quickly, <br className='max-md:hidden'/>easily and for free.</h1>
            <p className='my-6 text-[15px] text-gray-500'>With just one click, you can remove image backgrounds in seconds.<br className='max-sm:hidden'/> Our smart tool keeps every detail sharp, saves you time, and is completely free.</p>
            <div>
                <input type="file" name='' id='upload1' hidden/>
                <label htmlFor="upload1" className='inline-flex gap-3 px-3 py-3.5 rounded-full cursor-pointer bg-gradient-to-r from-[#03012C] to-[#009FFD] m-auto hover:scale-105 transition-all duration-700'>
                    <img width={20} src={assets.upload_btn_icon} alt="" />
                    <p className='text-white text-sm'>Upload your image</p>
                </label>
            </div>
        </div>
        {/* Right */}
        <div className='w-full max-w-md'>
            <img src={assets.header_img} alt="" />
        </div>
      </div>
  )
}

export default Header
