import React from 'react'
import './Hero.css'
import heroImage from '../../assets/hero-img.png';

const Hero = () => {
  return (
    <div className='hero-container'>
        <img src={heroImage} alt="" />
    </div>
  )
}

export default Hero