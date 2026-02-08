import React from 'react'
import wavyImage from '../../assets/wavy-lines-img.jpg'
import './AboutProcess.css'

const AboutProcess = () => {
  return (
    <div className='about-process-container'>
        <img src={wavyImage} alt="" />
        <h2><i className='bx bx-paper-plane'></i>Process Overview</h2>
        <h1>Unforgettable Getaways <br /> Escaping Routine</h1>
        <div className="process-cards">
          <div className="process-card-1">
            <h1>01</h1>
            <h2>Visa Voyage Agency</h2>
            <p>Lorem Ipsum is simply dummy text the <br /> printing and typeser</p>
          </div>
          <div className="process-card-2">
            <h1>02</h1>
            <h2>International Access Visas</h2>
            <p>Lorem Ipsum is simply dummy text the <br /> printing and typeser</p>
          </div>
          <div className="process-card-3">
            <h1>03</h1>
            <h2>Gateway to Global Citizenship</h2>
            <p>Lorem Ipsum is simply dummy text the <br /> printing and typeser</p>
          </div>
        </div>
    </div>
  )
}

export default AboutProcess