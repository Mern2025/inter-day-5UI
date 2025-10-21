import React from 'react'
import motor from '../assets/motor.png'

const Motor = () => {
  return (
    <>
        <div >
           <div className='container'>
                 <div className='mt-7'>
                    <h1 className='mt-[100px] flex justify-center font-ubuntu font-bold text-3xl text-[#42454A]'>High Efficiency Motor</h1>
                   <img className='mt-12' src={motor} alt="" />
                 </div>
           </div>
           
        </div>
    </>
  )
}

export default Motor