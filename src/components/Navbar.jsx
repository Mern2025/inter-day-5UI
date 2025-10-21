import React from 'react'
import { BsScooter } from "react-icons/bs";
const Navbar = () => {
  return (
    <>  
         <nav className='w-full bg-[#FFF] p-5'>
              <div className='container'>
                     <div className='flex justify-between items-center px-4'>
                          <div className='logo'>
                              <a href="#"><BsScooter  className="text-4xl"/></a>
                          </div>
                          <div className='flex'>
                              <ul className='flex gap-4 font-normal font-ubuntu text-[14px] text-[#42454A]'>
                                  <li><a href="#">PRODUCTS</a></li>
                                  <li><a href="#">GALLERY</a></li>
                                  <li><a href="#">CONTACT</a></li>
                              </ul>
                          </div>
                          <div className='buTTons flex gap-2 font-ubuntu'>
                               <button class="
                                px-4 py-3 
                             text-sm btn-text /* Text size and custom font styles */
                             bg-white text-gray-800 /* Background and text color */
                            rounded-md /* Rounded corners */
                             shadow-lg hover:shadow-xl /* Shadow effect */
                             transition duration-300 ease-in-out /* Transition for hover effect */
                             transform hover:-translate-y-0.5 /* Slight lift on hover */">                                    
                               SIGN IN
                               </button>

                               <button class="
                                 px-4 py-3
                                 text-sm btn-text 
                                 bg-[#5a595e] text-white
                                 rounded-md /* Rounded corners */
                                 shadow-lg hover:shadow-xl /* Shadow effect */
                                 transition duration-300 ease-in-out /* Transition for hover effect */
                                 transform hover:-translate-y-0.5 /* Slight lift on hover */
                                 hover:bg-gray-700 /* Slightly lighter dark background on hover */">                        
                                SIGN UP
                            </button>
                          </div>
                     </div>
              </div>
              <div className='mt-4 w-full h-[2px] bg-[#EAE8F3]'></div>
         </nav>
    </>
  )
}

export default Navbar
