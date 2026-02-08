import React from 'react'
import contactImage from '../../assets/contact-img.png'
import './ContactForm.css'

const ContactForm = () => {
  return (
    <div className='contact-section-container'>
            <img src={contactImage} alt="" />
        <div className="contact-text-area">
            <h2>Contact Information <i className='bx bxs-paper-plane'></i></h2>
            <h1>Let Your Wanderlust <br /> Guide You</h1>
            <div className="contact-form">
                <div className="contact-email-area">
                    <p>Your email</p>
                    <input type="text" placeholder='Your Email' />
                    <i className='bx bxs-paper-plane'></i>
                </div>
                <div className="contact-phone-area">
                    <p>Your email</p>
                    <input type="text" placeholder='Your Phone' />
                    <i className='bx bxs-phone'></i>
                </div>
                <div className="contact-address-area">
                    <p>Your Address</p>
                    <input type="text" placeholder='Your Address' />
                    <i className='bx bx-location-plus'></i>
                </div>
                <div className="contact-message-area">
                    <p>Your Message</p>
                    <textarea placeholder='Write a message...'></textarea>
                    <i className='bx bxs-envelope'></i>
                </div>
                <button>Send Message</button>
            </div>
        </div>
    </div>
  )
}

export default ContactForm