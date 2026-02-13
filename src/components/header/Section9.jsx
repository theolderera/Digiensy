import React from 'react'
import img24 from '../../assets/img24.svg'
import img25 from '../../assets/img25.svg'
import img26 from '../../assets/img26.svg'
import img27 from '../../assets/img27.svg'

import { TextField, IconButton, Box } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

const Section9 = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-[30px] px-5 md:px-[100px] bg-[#373737] text-white'>
            <div className='w-full md:w-[300px]'>
                <h1 className='text-[24px] md:text-[30px] font-bold mb-4'><span className='text-[#FF5300]'>Digie</span>ncy</h1>
                <p className='text-[14px] md:text-base mb-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sit a laoreet libero dis eget maecenas bibendum.</p>
                <div className='flex gap-[10px]'>
                    <img className='w-[30px] h-[30px]' src={img24} alt="" />
                    <img className='w-[30px] h-[30px]' src={img25} alt="" />
                    <img className='w-[30px] h-[30px]' src={img26} alt="" />
                    <img className='w-[30px] h-[30px]' src={img27} alt="" />
                </div>
            </div>

            <div className='w-full md:w-[300px]'>
                <h1 className='text-[24px] md:text-[30px] font-bold pb-[10px]'>Company</h1>
                <p className='text-[14px] md:text-base py-1'>About Us</p>
                <p className='text-[14px] md:text-base py-1'>Our Work</p>
                <p className='text-[14px] md:text-base py-1'>Client</p>
                <p className='text-[14px] md:text-base py-1'>Our Blog</p>
                <p className='text-[14px] md:text-base py-1'>Contact US</p>
            </div>

            <div className='w-full md:w-[300px]'>
                <h1 className='text-[24px] md:text-[30px] font-bold pb-[10px]'>Sevices</h1>
                <p className='text-[14px] md:text-base py-1'>About Us</p>
                <p className='text-[14px] md:text-base py-1'>Our Work</p>
                <p className='text-[14px] md:text-base py-1'>Client</p>
                <p className='text-[14px] md:text-base py-1'>Our Blog</p>
                <p className='text-[14px] md:text-base py-1'>Contact US</p>
            </div>

            <div className='w-full md:w-[300px]'>
                <h1 className='text-[24px] md:text-[30px] font-bold pb-[10px]'>Newsletter</h1>
                <p className='text-[14px] md:text-base mb-4'>ALorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem eget varius viverra in.</p>
                <Box
                    sx={{
                        display: "flex",
                        width: '100%',
                        maxWidth: 250,
                        backgroundColor: "#333", 
                        borderRadius: 1,
                        overflow: "hidden",
                    }}
                >
                    <TextField
                        placeholder="info@gmail.com"
                        variant="outlined"
                        fullWidth
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                bgcolor: "#222",    
                                borderColor: "#444",
                                "& fieldset": {
                                    borderColor: "#444",
                                },
                                "&:hover fieldset": {
                                    borderColor: "#FF5300",
                                },
                                "&.Mui-focused fieldset": {
                                    borderColor: "#FF5300",
                                },
                                input: {
                                    color: "#ccc",
                                    paddingLeft: 2,
                                },
                            },
                            "& .MuiInputLabel-root": {
                                color: "#ccc",
                            },
                        }}
                    />
                    <IconButton
                        sx={{
                            bgcolor: "#FF5300",
                            color: "#fff",
                            "&:hover": {
                                bgcolor: "#e64a00",
                            },
                            borderRadius: 0,
                            px: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        aria-label="send"
                    >
                        <SendIcon />
                    </IconButton>
                </Box>
            </div>
        </div>
    )
}

export default Section9
