import React from 'react'
import Header from './components/header/header'
import Section1 from './components/header/Section1'
import Section2 from './components/header/Section2'
import Section3 from './components/header/Section3'
import Section4 from './components/header/Section4'
import Section5 from './components/header/Section5'
import Section6 from './components/header/Section6'
import Section7 from './components/header/Section7'
import img19 from './assets/img19.svg'
import img29 from './assets/img29.svg'
import Section8 from './components/header/Section8'
import Section9 from './components/header/Section9'

const App = () => {
    return (
        <>
            <div>
                <Header />
                <Section1 />
                <Section2 />
                <Section3 />
                <Section4 />
                <Section5 />
                <Section6 />
                <Section7 />
                <div className='py-[40px] px-5 md:px-[100px] flex justify-center'>
                    <img className='w-full max-w-[600px]' src={img19} alt="" />
                </div>
                <Section8 />
                <Section9 />
                <div className='py-[10px] px-5 md:px-[100px] bg-[#FF5300] text-white flex flex-col sm:flex-row justify-between items-center gap-4'>
                    <p className='text-[12px] sm:text-[14px] md:text-base text-center sm:text-left'>Copyright 2021. All Right Reserved By Ojjomedia</p>
                    <img className='w-[80px] md:w-auto  hidden lg:flex' src={img29} alt="" />
                </div>
            </div>
        </>
    )
}

export default App
