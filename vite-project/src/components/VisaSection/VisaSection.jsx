import React from 'react'
import visaImage1 from '../../assets/visa-img-1.png'
import visaImage2 from '../../assets/visa-img-2.png'
import visaImage3 from '../../assets/visa-img-3.png'
import visaImage4 from '../../assets/visa-img-4.png'
import visaImage5 from '../../assets/visa-img-5.png'
import visaImage6 from '../../assets/visa-img-6.png'
import './VisaSection.css'

const VisaSection = () => {
  return (
    <div className='visa-section-container'>
        <div className="visa-card-1">
            <img src={visaImage1} alt="" />
            <div className="visa-text-area">
                <h2>Business Visa</h2>
                <p>Et purus duis sollicitudin dignissim <br /> habitant. Egestas nulla quis the <br /> venenatis cras sed eu</p>
                <i className='bx bx-right-arrow-alt'></i>
                <a href="#">Read More</a>
            </div>    
        </div>   
        <div className="visa-card-2">
            <img src={visaImage2} alt="" />
            <div className="visa-text-area">
                <h2>Business Visa</h2>
                <p>Et purus duis sollicitudin dignissim <br /> habitant. Egestas nulla quis the <br /> venenatis cras sed eu</p>
                <i className='bx bx-right-arrow-alt'></i>
                <a href="#">Read More</a>
            </div>    
        </div>   
        <div className="visa-card-3">
            <img src={visaImage3} alt="" />
            <div className="visa-text-area">
                <h2>Business Visa</h2>
                <p>Et purus duis sollicitudin dignissim <br /> habitant. Egestas nulla quis the <br /> venenatis cras sed eu</p>
                <i className='bx bx-right-arrow-alt'></i>
                <a href="#">Read More</a>
            </div>    
        </div>   
        <div className="visa-card-4">
            <img src={visaImage4} alt="" />
            <div className="visa-text-area">
                <h2>Business Visa</h2>
                <p>Et purus duis sollicitudin dignissim <br /> habitant. Egestas nulla quis the <br /> venenatis cras sed eu</p>
                <i className='bx bx-right-arrow-alt'></i>
                <a href="#">Read More</a>
            </div>    
        </div>   
        <div className="visa-card-4">
            <img src={visaImage5} alt="" />
            <div className="visa-text-area">
                <h2>Guide Visa</h2>
                <p>Et purus duis sollicitudin dignissim <br /> habitant. Egestas nulla quis the <br /> venenatis cras sed eu</p>
                <i className='bx bx-right-arrow-alt'></i>
                <a href="#">Read More</a>
            </div>    
        </div>   
        <div className="visa-card-6">
            <img src={visaImage6} alt="" />
            <div className="visa-text-area">
                <h2>Poor Visa</h2>
                <p>Et purus duis sollicitudin dignissim <br /> habitant. Egestas nulla quis the <br /> venenatis cras sed eu</p>
                <i className='bx bx-right-arrow-alt'></i>
                <a href="#">Read More</a>
            </div>    
        </div>   
    </div>
  )
}

export default VisaSection