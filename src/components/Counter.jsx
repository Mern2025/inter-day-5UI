import React from 'react'

const Counter = () => {
  return (
    <>
      <div class="max-w-6xl mx-auto w-full mb-7">
        
        <div class="text-center mb-8">
            <h1 class="text-[#42454A] text-6xl font-extrabold tracking-tight mb-4">
                LET'S RIDE
            </h1>
            
            <div class="w-2/3 mx-auto bg-white py-2 mb-4 
                        
                        rounded-sm">
                <div class="w-full h-0.5 bg-gray-200"></div>
            </div>

            <p class="text-lg text-gray-600">Explore the powerful features and capabilities of our product.</p>
        </div>

        <div class="flex flex-wrap justify-center gap-6 mt-10">
            
            <div class="bg-white p-8 w-40 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center text-center">
                <p class="text-4xl font-semibold text-gray-800 leading-none mb-1">
                    105<span class="text-xl font-normal ml-1">lbs</span>
                </p>
                <p class="text-sm text-gray-500 mt-1">Net Weight</p>
            </div>

            <div class="bg-white p-8 w-40 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center text-center">
                <p class="text-4xl font-semibold text-gray-800 leading-none mb-1">
                    26<span class="text-xl font-normal ml-1">mph</span>
                </p>
                <p class="text-sm text-gray-500 mt-1">Top Speed</p>
            </div>

            <div class="bg-white p-8 w-40 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center text-center">
                <p class="text-4xl font-semibold text-gray-800 leading-none mb-1">
                    38<span class="text-xl font-normal ml-1">miles</span>
                </p>
                <p class="text-sm text-gray-500 mt-1">Max Range</p>
            </div>
            
            <div class="bg-white p-8 w-40 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center text-center">
                <p class="text-4xl font-semibold text-gray-800 leading-none mb-1">
                    89<span class="text-xl font-normal ml-1">nm</span>
                </p>
                <p class="text-sm text-gray-500 mt-1">Max Torques</p>
            </div>

            <div class="bg-white p-8 w-40 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center text-center">
                <p class="text-4xl font-semibold text-gray-800 leading-none mb-1">
                    22%<span class="text-xl font-normal ml-1">slope</span>
                </p>
                <p class="text-sm text-gray-500 mt-1">Hill Climbing</p>
            </div>

            <div class="bg-white p-8 w-40 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center text-center">
                <p class="text-4xl font-semibold text-gray-800 leading-none mb-1">
                    2x
                </p>
                <p class="text-sm text-gray-500 mt-1">Hydraulic Disc Brakes</p>
            </div>

        </div>

    </div>
    </>
  )
}

export default Counter
