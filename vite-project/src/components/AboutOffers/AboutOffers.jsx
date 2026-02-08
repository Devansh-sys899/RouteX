import React from 'react'
import passportPerson from '../../assets/about-passport-person.jpg'
import aboutEarthIcon from '../../assets/service-img-1.png'
import passportImage from '../../assets/about-passport-img.jpg'
import './AboutOffers.css'

const AboutOffers = () => {
  return (
    <div className='about-offers-container'>
        <div className="big-image-area">
            <img src={passportPerson} alt="" />
        </div>
        <div className="offer-text-area">
            <img src={aboutEarthIcon} alt="" />
            <h2>Get our best offers quickly</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Ipsam, consequatur culpa. Provident fugiat ad aperiam  </p>
            <button>Contact Us <i className='bx bx-right-arrow-alt'></i></button>
            <img src={passportImage} alt="" />
        </div>
        <div className="achievement-box">
            <div className="project-box">
                <h1>10k+</h1>
                <p>Complete project</p>
            </div>
            <div className="project-box">
                <h1>20+</h1>
                <p>Team Members</p>
            </div>
            <div className="project-box">
                <h1>5k+</h1>
                <p>Winning rounds</p>
            </div>
            <div className="project-box">
                <h1>100+</h1>
                <p>Clients reviews</p>
            </div>
        </div>
    </div>
  )
}

export default AboutOffers