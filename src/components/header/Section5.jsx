import React from 'react'

const Section5 = () => {
  return (
    <div className='py-[40px] px-5 md:px-[100px]'>
        <h1 className='text-[28px] md:text-[40px] font-bold text-center leading-tight'>Some <span className='text-[#FF5300]'> Great <br /> Words</span> From Our Clients</h1>
        <div className='flex flex-col md:flex-row justify-between gap-5 md:gap-4 pt-[30px]'>
            <div className='w-full md:w-[500px] bg-[#FF5300] text-white p-[30px] md:p-[50px] rounded-sm'>
                <h1 className='text-[18px] md:text-[20px] font-bold'>Justin Septimus</h1>
                <p className='py-[10px] text-[14px] md:text-base'>CEO,word yt</p>
                <p className='text-[14px] md:text-base'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sit a laoreet libero dis eget maecenas bibendum. Morbi lacinia eu, etiam volutpat morbi et amet, sagittis adipiscing. </p>
            </div>
            <div className='w-full md:w-[500px] bg-[#FF5300] text-white p-[30px] md:p-[50px] rounded-sm'>
                <h1 className='text-[18px] md:text-[20px] font-bold'>Ashlynn Gouse</h1>
                <p className='py-[10px] text-[14px] md:text-base'>CEO,word yt</p>
                <p className='text-[14px] md:text-base'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sit a laoreet libero dis eget maecenas bibendum. Morbi lacinia eu, etiam volutpat morbi et amet, sagittis adipiscing. </p>
            </div>
        </div>
    </div>
  )
}

export default Section5
