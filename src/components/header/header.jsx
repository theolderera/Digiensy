import React from 'react'
import img1 from '../../assets/img1.svg'
import img30 from '../../assets/img30.svg'
import LightModeIcon from '@mui/icons-material/LightMode';

let head = ["home", "About Us", "Our Work", 'Clients', 'Our Blog', 'Contact Us']

const Header = () => {
    return (
        <div className='flex justify-between py-[20px] px-5 md:px-[100px] items-center'>
            <img className='w-[120px] md:w-auto' src={img1} alt="" />
            <div className='hidden lg:flex gap-[40px] font-bold text-[17px]'>{
                head.map((el, index) => {
                    return (<a className='hover:text-[#FF5300] hover:border-b hover:border-[#FF5300]' key={index} href="">{el}</a>
                    );
                })
            }</div>
            <LightModeIcon className='hidden md:block' />
            <img className='block lg:hidden w-[30px]' src={img30} alt="" />
        </div>
    )
}

export default Header
