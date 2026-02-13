import React from 'react'
import img8 from '../../assets/img8.svg'
import img9 from '../../assets/img9.svg'
import img10 from '../../assets/img10.svg'
import img11 from '../../assets/img11.svg'

const box=[
    {
        id:1,
        avatar:img8,
        h1:"Gustavo Herwitz",
        p:'UI/UX Designer'
    },
    {
        id:2,
        avatar:img9,
        h1:"Gustavo Herwitz",
        p:'UI/UX Designer'
    },
    {
        id:3,
        avatar:img10,
        h1:"Gustavo Herwitz",
        p:'UI/UX Designer'
    },
    {
        id:4,
        avatar:img11,
        h1:"Gustavo Herwitz",
        p:'UI/UX Designer'
    },
]

const Section4 = () => {
  return (
    <div className='py-[50px] px-5 md:px-[100px]'>
        <h1 className='text-center text-[28px] md:text-[40px] font-bold leading-tight'>We Have <br /> <span className='text-[#FF5300]'> Some Awesome</span> People</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-4 pt-[30px]'>
    {
      box.map((el)=>{
        return (
          <div className='flex flex-col items-center gap-[10px] pb-[10px] shadow-2xl rounded-sm'  key={el.id}>
            <img className='w-full' src={el.avatar} alt="" />
            <h1 className='font-bold text-[16px] md:text-[18px]'>{el.h1}</h1>
            <h1 className='text-[14px] md:text-base text-gray-600'>{el.p}</h1>
          </div>
        )
      })
    }
        </div>
    </div>
  )
}

export default Section4
