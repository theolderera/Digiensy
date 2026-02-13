import React from 'react'
import img19 from '../../assets/img20.svg'
import img20 from '../../assets/img21.svg'
import img21 from '../../assets/img22.svg'
import img22 from '../../assets/img23.svg'

const Section8 = () => {
  return (
    <div className='py-[40px] px-5 md:px-[100px] flex flex-wrap justify-center md:justify-between gap-8 md:gap-4 items-center'>
        <img className='w-[120px] md:w-auto' src={img19} alt="" />
        <img className='w-[120px] md:w-auto' src={img20} alt="" />
        <img className='w-[120px] md:w-auto' src={img21} alt="" />
        <img className='w-[120px] md:w-auto' src={img22} alt="" />
    </div>
  )
}

export default Section8
