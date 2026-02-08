import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Services from '../components/Services/Services'
import Offers from '../components/Offers/Offers'
import Footer from '../components/Footer/Footer'
import About from '../components/AboutUs/About'

const Home = () => {
  return (
    <div>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Offers />
        <Footer />
    </div>
  )
}

export default Home