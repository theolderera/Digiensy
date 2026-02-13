import React from 'react'
import img12 from '../../assets/img12.svg'
import img13 from '../../assets/img13.svg'
import img14 from '../../assets/img14.svg'
import img15 from '../../assets/img15.svg'

const Section6 = () => {
    return (
        <div className='py-[40px] px-5 md:px-[100px]'>
            <h1 className='text-center text-[28px] md:text-[40px] font-bold leading-tight'>Our Latest <span className='text-[#FF5300]'> Blogs <br /> Will Keep</span> Everyone Updated</h1>

            <div className='flex flex-col md:flex-row justify-between gap-5 md:gap-4 pt-[30px]'>
                <div className='w-full md:w-[550px] flex flex-col sm:flex-row items-start shadow-2xl p-[20px] md:p-[30px] rounded-sm gap-4'>
                    <div className='flex flex-col gap-[20px] md:gap-[30px]'>
                        <p className='text-[#FF5300] text-[14px] md:text-base'>Graphic Design</p>
                        <p className='text-[18px] md:text-[20px] font-semibold'>35 Stellar Graphic
                            Design Blogs to Keep You
                            Educated and Inspired</p>
                        <div className='flex items-center gap-2'>
                            <img className='w-[40px] h-[40px]' src={img13} alt="" />
                            <div>
                                <p className='font-bold text-[14px] md:text-base'>Cristofer Westervelt</p>
                                <p className='text-[12px] md:text-[14px] text-gray-600'>January 25, 2021 5 min Read</p>
                            </div>
                        </div>
                    </div>
                    <img className='w-full sm:w-[150px] md:w-auto' src={img12} alt="" />
                </div>

                <div className='w-full md:w-[550px] flex flex-col sm:flex-row items-start shadow-2xl p-[20px] md:p-[30px] rounded-sm gap-4'>
                    <div className='flex flex-col gap-[20px] md:gap-[30px]'>
                        <p className='text-[#FF5300] text-[14px] md:text-base'>Managing Director</p>
                        <p className='text-[18px] md:text-[20px] font-semibold'>35 Stellar Graphic
                            Design Blogs to Keep You
                            Educated and Inspired</p>
                        <div className='flex items-center gap-2'>
                            <img className='w-[40px] h-[40px]' src={img15} alt="" />
                            <div>
                                <p className='font-bold text-[14px] md:text-base'>Cristofer Westervelt</p>
                                <p className='text-[12px] md:text-[14px] text-gray-600'>January 25, 2021 5 min Read</p>
                            </div>
                        </div>
                    </div>
                    <img className='w-full sm:w-[150px] md:w-auto' src={img14} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Section6
