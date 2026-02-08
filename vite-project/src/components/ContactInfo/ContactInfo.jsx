import React from 'react'
import './ContactInfo.css'
import contactInfoImg from '../../assets/blog-img-3.jpg'
import contactMapImg from '../../assets/contact-map.png'

const ContactInfo = () => {
  return (
    <div className='contact-info-container'>
        <h2>Contact Information</h2>
        <h1>Let Your Wanderlust <br /> Guide You</h1>
        <div className="country-cards">
            <a href="#">Asia</a>
            <a href="#">Europe</a>
            <a href="#">North America</a>
            <a href="#">Australia</a>
        </div>
        <div className="store-info-area">
            <div className="store-info-fields">
                <div className="store-phone-field">
                    <i className='bx bxs-phone'></i>
                    <p>Requesting a call:</p>
                    <h2>(629) 555-0129</h2>
                </div>
                <div className="store-email-field">
                    <i className='bx bxs-envelope'></i>
                    <p>Email:</p>
                    <h2>Info@example.com</h2>
                </div>
                <div className="store-address-field">
                    <i className='bx bxs-location-plus'></i>
                    <p>Location:</p>
                    <h2>6391 Elgin St. Celina, <br /> Delaware 10299</h2>
                </div>
            </div>
            <div className="store-timing-fields">
                <div className="monday-field">
                    <p>Monday</p>
                    <i className='bx bxs-time'></i>
                    <h2>9am - 8pm</h2>
                </div>
                <div className="tuesday-field">
                    <p>Tuesday-Thursday</p>
                    <i className='bx bxs-time'></i>
                    <h2>9am - 8pm</h2>
                </div>
                <div className="saturday-field">
                    <p>Saturday</p>
                    <i className='bx bxs-time'></i>
                    <h2>9am - 8pm</h2>
                </div>
            </div>
            <img src={contactInfoImg} alt="" />
        </div>
        <img src={contactMapImg} alt="" />
    </div>
  )
}

export default ContactInfo