import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import groupImage from '../assets/img1.png'
import bannerIMG from '../assets/banner_image.png'

const Banner = () => {
  return (
    <>
        <div className='w-full flex justify-between mt-12'>
              <div className='container flex'>
                  <div className='content'>
                    <div className='text'>
                    <h1 className='text-[#42454A] font-light text-7xl font-ubuntu mb-1'>Let's Ride </h1>
                    <h2 className='text-[#42454A] font-extrabold text-8xl'>THE FUTURE.</h2>
                    </div>
                  <div className='w-[400px] h-[2px] bg-[#42454A] mt-12 mb-12'></div>
                  <p className='text-[#42454A] text-[22px] font-ubuntu font-normal w-90'>Simple and sleek design with users in mind.</p>
                    <div className='sub-item mt-12 flex items-center gap-4'>
                        <button className='py-4 px-4 bg-[#42454A] text-[#FFF] text-[22px] font-medium rounded-[1px]'><IoIosArrowRoundForward /></button>
                        <button className=' font-ubuntu text-[#17181A] font-medium '>BY NOW</button>
                        <p className='w-26 font-medium font-ubuntu font-2xl'> Watch our video how it works</p>
                        <img src={groupImage} alt="loading" />
                    </div>
                  </div>
                <div className='IMG'>
                   <img src={bannerIMG} alt="" />
                </div>
              </div>
        </div>
    </>
  )
}

export default Banner 
