import React from 'react'
import PageName from '../components/PageName/PageName'
import Navbar from '../components/Navbar/Navbar'
import AboutChoose from '../components/AboutChoose/AboutChoose'
import AboutProcess from '../components/AboutProcess/AboutProcess'
import AboutOffers from '../components/AboutOffers/AboutOffers'
import AboutCountries from '../components/AboutCountries/AboutCountries'
import Footer from '../components/Footer/Footer'

const About = () => {
  return (
    <div>
        <Navbar />
        <PageName page='About Us' />
        <AboutChoose />
        <AboutProcess />
        <AboutOffers />
        <AboutCountries />
        <Footer />
    </div>
  )
}

export default About