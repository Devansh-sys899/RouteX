import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer-container'>
        <div className="logo-area">
            <h1>RouteX</h1>
            <p>Corporate business typically refers <br /> to large-scale mansola it enterprises or <br /> organizat</p>
            <div className="social-icons">
               <i className='bx bxl-facebook'></i>
               <i className='bx bxl-pinterest'></i>
               <i className='bx bxl-instagram'></i>
               <i className='bx bxl-linkedin'></i>
               <i className='bx bxl-tiktok'></i>
            </div>
        </div>
        <div className="service-area">
            <h1>Services</h1>
            <a href="#"><i className='bx bx-chevron-right'></i>Mistakes to avoid</a>
            <a href="#"><i className='bx bx-chevron-right'></i>Your Startup</a>
            <a href="#"><i className='bx bx-chevron-right'></i>Knew About Fonts</a>
            <a href="#"><i className='bx bx-chevron-right'></i>Knew About Fonts</a>
        </div>
        <div className="links-area">
            <h1>Useful links</h1>
            <a href="#"><i className='bx bx-chevron-right'></i>Latest news</a>
            <a href="#"><i className='bx bx-chevron-right'></i>Careers</a>
            <a href="#"><i className='bx bx-chevron-right'></i>General Inquiries</a>
            <a href="#"><i className='bx bx-chevron-right'></i>Case Studies</a>
        </div>
        <div className="contact-area">
            <h1>Subscribe Our Newsletter</h1>
            <input type="text" placeholder = 'Email Address' />
            <button>Subscribe</button>
        </div>
        <div className="copyright-area">
            <p>Copyright © 2025 RRDevs. All Rights Reserved</p>
            <a href="#">Terms & Conditions</a>
        </div>
    </div>
  )
}

export default Footer