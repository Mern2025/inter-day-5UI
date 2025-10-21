import React from 'react'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Counter from '../components/Counter'
import Motor from '../components/Motor'


const Landing = () => {
  return (
    <div>
        <Navbar/>
        <Banner/>
        <Counter/>
        <Motor/>
    </div>
  )
}

export default Landing