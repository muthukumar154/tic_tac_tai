import React from 'react'

const ScoreBoard = ({score}) => {
  return (
    <div className='flex justify-between w-[300px] text-lg font-semibold mb-4'>
      <div className='text-[#38BDF8]'>You (X) : {score.X}</div>
      <div className='text-[#F472B6]'>AI (O) : {score.O}</div>
    </div>
  )
}

export default ScoreBoard