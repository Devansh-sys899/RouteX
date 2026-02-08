import React from 'react'
import backgroundImage from '../../assets/passport-img.jpg'
import './Services.css'
import image1 from '../../assets/service-img-1.png'
import image2 from '../../assets/service-img-2.png'
import image3 from '../../assets/service-img-3.png'
import image4 from '../../assets/travel-img-5.jpg'

const Services = () => {
  return (
    <div className='service-container'>
        <img src={backgroundImage} alt="" />
        <h2>Our Services <i class='bx bxs-paper-plane'></i></h2>
        <h1>Adventure Unleashed Discover Your Next</h1>
        <div className="service-cards">
            <div className="card-1">
                <img src={image1} alt="" />
                <h2>Foods and Wine Tours</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
            </div>
            <div className="card-2">
                <img src={image2}  />
                <h2>Travel Opportunities</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
            </div>
            <div className="card-3">
                <img src={image3} alt="" />
                <h2>Foods and Wine Tours</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
            </div>
        </div>
        <div className="lower-service-container">
            <img src={image4} alt="" />
            <div className="lower-service-cards">
                <div className="lower-card-1">
                    <img src={image1} alt="" />
                    <h1>200+</h1>
                    <p>Team Member</p>
                </div>
                <div className="lower-card-2">
                    <img src={image2} alt="" />
                    <h1>10k+</h1>
                    <p>Complete Projects</p>
                </div>
                <div className="lower-card-3">
                    <img src={image3} alt="" />
                    <h1>20+</h1>
                    <p>Winning Awards</p>
                </div>
                <div className="lower-card-4">
                    <img src={image2} alt="" />
                    <h1>900+</h1>
                    <p>Client Review</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Services