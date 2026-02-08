import React from 'react'
import image1 from '../../assets/offer-img-1.png'
import image2 from '../../assets/offer-img-2.png'
import image3 from '../../assets/offer-img-3.png'
import image4 from '../../assets/offer-img-4.png'
import image5 from '../../assets/offer-img-5.png'
import './Offers.css'

const Offers = () => {
    return (
        <div className='offers-container'>
            <h2>We offer <i class='bx bxs-paper-plane'></i></h2>
            <h1>Escape to Extraordinary Next Adventure</h1>
            <div className="offer-cards">
                <div className="offer-card-1">
                    <img src={image1} alt="" />
                    <h2>IELTS Coaching</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
                    <a href="#">Learn More<i className='bx bx-right-arrow-alt'></i></a>
                </div>
                <div className="offer-card-2">
                    <img src={image2} alt="" />
                    <h2>Language Coaching</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
                    <a href="#">Learn More<i classname='bx bx-right-arrow-alt'></i></a>
                </div>
                <div className="offer-card-3">
                    <img src={image3} alt="" />
                    <h2>Global Gateway</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
                    <a href="#">Learn More<i className='bx bx-right-arrow-alt'></i></a>
                </div>
                <div className="offer-card-4">
                    <img src={image4} alt="" />
                    <h2>TOFEL Coaching</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
                    <a href="#">Learn More<i className='bx bx-right-arrow-alt'></i></a>
                </div>
                <div className="offer-card-5">
                    <img src={image5} alt="" />
                    <h2>Dualungo Coaching</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci beatae delectus necessitatibus asperiores harum quas! </p>
                    <a href="#">Learn More<i className='bx bx-right-arrow-alt'></i></a>
                </div>
            </div>
        </div>
    )
}

export default Offers