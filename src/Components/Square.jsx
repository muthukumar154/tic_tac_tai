import React from 'react'
import { motion } from 'framer-motion'
const Square = ({ value, onClick }) => {
  return (
    <motion.button 
      className='w-[90px] h-[90px] bg-[#1E293B] flex justify-center items-center text-4xl font-bold' 
      onClick={onClick}
      whileTap={{scale:0.9}}
    >
      {value}
    </motion.button>
  )
}

export default Square