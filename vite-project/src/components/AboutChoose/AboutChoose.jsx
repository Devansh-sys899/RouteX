import React from 'react'
import './AboutChoose.css'
import aboutImg1 from '../../assets/about-img-1.png'
import aboutImg2 from '../../assets/about-img-2.png'
import aboutLogoImage from '../../assets/about-logo.png'
import aboutIcon1 from '../../assets/about-icon-img-1.png'
import aboutIcon2 from '../../assets/about-icon-img-2.png'
import aboutIcon3 from '../../assets/about-icon-img-3.png'

const AboutChoose = () => {
  return (
    <div className='about-choose-container'>
        <div className="choose-image-area">
        <img src={aboutImg2} alt="" />
        <img src={aboutImg1} alt="" />
        <img src={aboutLogoImage} alt="" />
        <div className="choose-experience-box">
            <h2>25</h2>
            <p>Years of  <br /> Experience</p>
        </div>
        </div>
        <div className="choose-text-area">
            <h2><i className='bx bxs-paper-plane'></i>Why Choose us</h2>
            <h1>Where Wanderlust Meets Dream Destinations</h1>
            <p>Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa Et purus duis sollicitudin dignissim habitant. Egestas nulla</p>
            <div className="choose-cards">
                <div className="choose-card-1">
                    <img src={aboutIcon1} alt="" />
                    <h2>Passport Plus</h2>
                    <p><i className='bx bx-check'></i>Beyond Border Immigration</p>
                    <p><i className='bx bx-check'></i>Worldwide Visa Assistance</p>
                </div>
                <div className="choose-card-2">
                    <img src={aboutIcon2} alt="" />
                    <h2>Global Entry Bus</h2>
                    <p><i className='bx bx-check'></i>GlobeTrot Visa Services</p>
                    <p><i className='bx bx-check'></i>Infinity Visa Solutions</p>
                </div>
            </div>
            <button>Read More <i className='bx bx-right-arrow-alt'></i></button>
            <div className="choose-contact-area">
                <img src={aboutIcon3} alt="" />
                <p>Need Help?</p>
                <h2>(808)-555-111</h2>
            </div>
        </div>
    </div>
  )
}

export default AboutChoose