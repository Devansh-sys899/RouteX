import React from 'react'
import australiaImage from '../../assets/country-img-1.png'
import bahamasImage from '../../assets/country-img-2.png'
import BelizeImage from '../../assets/country-img-3.png'
import brazilImage from '../../assets/country-img-4.png'
import peruImage from '../../assets/country-img-5.png'
import colombiaImage from '../../assets/country-img-6.png'
import './AboutCountries.css'

const AboutCountries = () => {
  return (
    <div className='about-countries-container'>
        <div className="country-upper-area">
            <h2>Countries category <i className='bx bxs-paper-plane'></i></h2>
            <h1>Experience the World <br /> Anew Unveil Hidden</h1>
        </div>
        <div className="countries-area">
            <div className="country-name-area">
                <h1>Asia <i className='bx bx-chevron-right'></i></h1>
                <h1>Europe <i className='bx bx-chevron-right'></i></h1>
                <h1>North America <i className='bx bx-chevron-right'></i></h1>
                <h1>Australia <i className='bx bx-chevron-right'></i></h1>
                <h1>Latine America <i className='bx bx-chevron-right'></i></h1>
            </div>
            <div className="country-card-area">
                <div className="australia-card">
                    <img src={australiaImage} alt="" />
                    <h2>Australia</h2>
                </div>
                <div className="australia-card">
                    <img src={bahamasImage} alt="" />
                    <h2>Bahamas</h2>
                </div>
                <div className="australia-card">
                    <img src={BelizeImage} alt="" />
                    <h2>Belize</h2>
                </div>
                <div className="australia-card">
                    <img src={brazilImage} alt="" />
                    <h2>Brazil</h2>
                </div>
                <div className="australia-card">
                    <img src={peruImage} alt="" />
                    <h2>Peru</h2>
                </div>
                <div className="australia-card">
                    <img src={colombiaImage} alt="" />
                    <h2>Colombia</h2>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutCountries