import React from 'react'
import img3 from '../../assets/img3.svg'
import img4 from '../../assets/img4.svg'
import img5 from '../../assets/img5.svg'
import img6 from '../../assets/img6.svg'
import img7 from '../../assets/img7.svg'
import Button from '@mui/material/Button'

const box = [
    {
        id: 1,
        avatar: img4,
        text: "World leader in consultingand finance"
    },
    {
        id: 2,
        avatar: img5,
        text: "A focused team with aspecialized skill"
    },
    {
        id: 3,
        avatar: img6,
        text: "Trusted and professionaladvisors for you"
    },
    {
        id: 4,
        avatar: img7,
        text: "Experience to give you abetter results"
    },
]

const Section2 = () => {
    return (
        <div className='py-[50px] px-5 md:px-[100px]'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4'>
                <img className='w-full md:w-auto max-w-[500px]' src={img3} alt="" />
                <div className='flex flex-col gap-[10px] items-start w-full md:w-[550px]'>
                    <h1 className='text-[28px] md:text-[40px] font-bold leading-tight'>We Are
                        <span className='text-[#FF5300]'> Making
                            Ideas Better</span> For Everyone</h1>
                    <p className='text-[14px] md:text-base text-gray-700'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nascetur imperdiet at a augue ullamcorper. Leo faucibus feugiat rutrum aenean. Nisi, lectus aliquet aliquam consectetur augue praesent. Lorem vulputate orci eget mi, sed pulvinar.
                        Ornare etiam erat volutpat tempor fringilla mi. Elit a blandit faucibus est, dui interdum ut amet. Adipiscing feugiat vel at posuere in. Pellentesque volutpat vestibulum.</p>
                    <Button sx={{ backgroundColor: '#FF5300' }} variant="contained">Contact Us</Button>
                </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-4 pt-[50px]'>{
                box.map((el)=>{
                    return ( <div className='w-full flex flex-col items-center text-center p-[20px] rounded-sm shadow-2xl'  key={el.id}>
                        <img className='mb-4' src={el.avatar} alt="" />
                        <p className='text-[14px] md:text-base'>{el.text}</p>
                    </div>
                    )
                })
            }</div>
        </div>
    )
}

export default Section2
