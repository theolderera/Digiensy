import React from 'react'
import img16 from '../../assets/img16.svg'
import img17 from '../../assets/img17.svg'
import img18 from '../../assets/img18.svg'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'

const box = [
    {
        id: 1,
        img: img16,
        p1: 'Drop a line',
        p2: 'Mail Us',
        p3: 'Support87@gmial.com',
        p4: 'ijkuiu874@gmial.com'
    },
    {
        id: 2,
        img: img17,
        p1: 'Drop a line',
        p2: 'Mail Us',
        p3: 'Support87@gmial.com',
        p4: 'ijkuiu874@gmial.com'
    },
    {
        id: 3,
        img: img18,
        p1: 'Drop a line',
        p2: 'Mail Us',
        p3: 'Support87@gmial.com',
        p4: 'ijkuiu874@gmial.com'
    },
]

const Section7 = () => {
    return (
        <div className='py-[40px] px-5 md:px-[100px]'>
            <h1 className='text-[28px] md:text-[40px] font-bold text-center leading-tight'>Feel <span className='text-[#FF5300]'> Free <br /> to Contact</span> With Us</h1>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-5 pt-[30px]'>
                {
                    box.map((el) => {
                        {
                            return (
                                <div className='w-full flex flex-col gap-[10px] shadow-2xl p-[20px] rounded-sm items-start' key={el.id}>
                                    <div className='flex items-center gap-[20px]'>
                                        <img className='w-[50px] h-[50px]' src={el.img} alt="" />
                                        <div>
                                            <p className='font-bold text-[#FF5300] text-[14px]'>{el.p1}</p>
                                            <p className='font-bold text-[18px] md:text-[20px]'>{el.p2}</p>
                                        </div>
                                    </div>
                                    <p className='text-[14px] md:text-base'>{el.p3}</p>
                                    <p className='text-[14px] md:text-base'>{el.p4}</p>
                                </div>)
                        }
                    })
                }
            </div>


            <div className='pt-[40px] flex flex-col items-center gap-[10px]'>
                <h1 className='text-[28px] md:text-[40px] font-bold text-center leading-tight'>Send Your <span className='text-[#FF5300]'>Message To Us</span></h1>
                <div className='w-full md:w-[700px] flex flex-col gap-[20px]'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-[10px]'>
                        <TextField id="outlined-basic" label="Name" variant="outlined" />
                        <TextField id="outlined-basic" label="Email" variant="outlined" />
                        <TextField id="outlined-basic" label="Mobile No" variant="outlined" />
                        <TextField id="outlined-basic" label="Subject" variant="outlined" />
                    </div>
                    <TextField sx={{width:'100%'}} id="outlined-textarea" label="Send Massage" variant="outlined" multiline rows={4}/>
                    <Button sx={{backgroundColor:'#FF5300'}} variant="contained">Contact Us</Button>
                </div>
            </div>
        </div>
    )
}

export default Section7
