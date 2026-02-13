import Button from '@mui/material/Button'
import React from 'react'
import img2 from '../../assets/img2.svg'

const Section1 = () => {
    return (
        <div className='flex flex-col md:flex-row justify-between items-center py-[50px] md:py-[100px] px-5 md:px-[100px] bg-[#FFF7F4] gap-8 md:gap-4'>
            <div className='w-full md:w-[450px] flex flex-col gap-[10px] items-start'>
                <h1 className='text-[32px] md:text-[50px] font-bold leading-tight'>We Are The Best 
                    <span className='text-[#FF5300]'> Digital Agency</span> for
                    business</h1>
                <p className='text-[14px] md:text-base text-gray-700'>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                <Button sx={{backgroundColor:'#FF5300'}} variant="contained">Contact Us</Button>
            </div>
            <img className='w-full md:w-auto max-w-[500px]' src={img2} alt="" />
        </div>
    )
}

export default Section1
