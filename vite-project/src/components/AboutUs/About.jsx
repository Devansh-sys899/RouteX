import React from 'react'
import './About.css'
import travelImage1 from '../../assets/travel-img-1.jpg'
import travelImage2 from '../../assets/travel-img-2.jpg'
import travelImage3 from '../../assets/travel-img-3.jpg'

const About = () => {
  return (
    <div className='about-container'>
        <div className="image-area">
            <img src={travelImage1} alt="" />
            <img src={travelImage2} alt="" />
            <img src={travelImage3} alt="" />
            <div className="experience-background"></div>
            <div className="experience-box">
              <h1 className="experience-years-heading">10+</h1>
              <h2 className="experience-heading">Years Of Experience</h2>
            </div>
        </div>
        <div className="text-area">
          <h2 className="section-heading">About Us<i class='bx bxs-paper-plane'></i></h2>
          <h1 className='main-heading'>Unknown Wanderlust Your Journey into</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda deserunt reiciendis ipsam odio et, quas natus minus sit </p>
          <div className="safety-area">
            <h2><i class='bx bxs-checkbox-checked'></i>Safety Guides </h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
          </div>
          <div className="Passport-area">
            <h2><i class='bx bxs-checkbox-checked'></i>Passport Assistance </h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
          </div>
          <button>Read More<i class='bx bx-right-arrow-alt'></i></button>
        </div>
    </div>
  )
}

export default About