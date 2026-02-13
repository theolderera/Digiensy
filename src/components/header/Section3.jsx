import Button from '@mui/material/Button'
import React from 'react'

const box = [
    {
        id: 1,
        h1: '250+',
        p: 'Global Customer'
    },
    {
        id: 2,
        h1: '156+',
        p: 'Project Completed'
    },
    {
        id: 3,
        h1: '50+',
        p: 'Team Member'
    },
    {
        id: 4,
        h1: '15+',
        p: 'Our Company'
    },
]

const Section3 = () => {
    return (
        <div className='bg-[#FFF7F4] flex flex-col md:flex-row justify-between items-center py-[40px] px-5 md:px-[100px] gap-8 md:gap-4'>
            <div className='w-full md:w-[500px] flex flex-col gap-[20px] items-start'>
                <h1 className='text-[28px] md:text-[40px] font-bold leading-tight'>We Have Completed <span className='text-[#FF5300]'> 150+ Projects</span> Succesfully</h1>
                <p className='text-[14px] md:text-base text-gray-700'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nascetur imperdiet at a augue ullamcorper. Leo faucibus feugiat rutrum aenean. Nisi, lectus aliquet aliquam consectetur augue praesent. Lorem vulputate orci eget mi, sed pulvinar.
                    Ornare etiam erat volutpat tempor fringilla mi. Elit a blandit faucibus est, dui interdum ut amet. Adipiscing feugiat vel at posuere in. Pellentesque volutpat vestibulum.</p>
                <Button sx={{ backgroundColor: '#FF5300' }} variant="contained">Contact Us</Button>
            </div>
            <div className='grid grid-cols-2 gap-[20px] w-full md:w-auto'>{
                box.map((el) => {
                    return (
                        <div className='w-full md:w-[250px] h-[180px] md:h-[250px] flex flex-col shadow-2xl items-center justify-center' key={el.id}>
                            <h1 className='text-[40px] md:text-[50px] font-bold'>{el.h1}</h1>
                            <h1 className='text-[14px] md:text-base'>{el.p}</h1>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default Section3
