import React,{ useState } from 'react'
import './Navbar.css'
import logo from '../../assets/Logo.png';
import contact from '../../assets/Contact.png'

const Navbar = () => {

  return (
    <div className="navbar">
        <img className='logo' src = {logo} alt="" />
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/visa">Visa</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/application">Application</a></li>
        </ul>
        <img className='contact-image' src = {contact} alt="" />
    </div>
  )
}

export default Navbar