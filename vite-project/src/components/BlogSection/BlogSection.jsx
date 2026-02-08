import React from 'react'
import blogFieldImg1 from '../../assets/blog-img-1.png'
import blogFieldImg2 from '../../assets/blog-img-2.png'
import blogFieldImg3 from '../../assets/blog-img-3.jpg'
import popularImage1 from '../../assets/blog-img-1.png'
import popularImage3 from '../../assets/blog-img-2.png'
import popularImage2 from '../../assets/blog-img-3.jpg'

import './BlogSection.css'

const BlogSection = () => {
  return (
    <div className='blog-section-container'>
        <div className="blog-fields-area">
            <div className="blog-1">
                <img src={blogFieldImg1} alt="" />
                <div className="blog-social-icons">
                    <div className="blog-icon-1">
                        <i className='bx bx-user'></i>
                        <p>RouteX</p>
                    </div>
                    <div className="blog-icon-2">
                        <i className='bx bx-calendar'></i>
                        <p>July 26,2024</p>
                    </div>
                    <div className="blog-icon-3">
                        <i className='bx bx-chat'></i>
                        <p>No Comments</p>
                    </div>
                </div>
                <h1>Cultural Encounters and Connections Cruise Booking and Packages</h1>
                <p>Nancy boy Charles down the pub get stuffed mate easy peasy brown bread car boot squiffy loo, blimey arse over tit it’s your round cup of char horse play chimney pot old. Chip shop bonnet barney owt to do with me what a plonker hotpot loo that gormless off his nut a blinding shot Harry</p>
                <button>Read More <i className='bx bx-right-arrow-alt'></i></button>
            </div>
            <div className="blog-2">
                <img src={blogFieldImg2} alt="" />
                <div className="blog-social-icons">
                    <div className="blog-icon-1">
                        <i className='bx bx-user'></i>
                        <p>RouteX</p>
                    </div>
                    <div className="blog-icon-2">
                        <i className='bx bx-calendar'></i>
                        <p>July 26,2024</p>
                    </div>
                    <div className="blog-icon-3">
                        <i className='bx bx-chat'></i>
                        <p>No Comments</p>
                    </div>
                </div>
                <h1>The Road to Adventure Embarking on New Horizons</h1>
                <p>Nancy boy Charles down the pub get stuffed mate easy peasy brown bread car boot squiffy loo, blimey arse over tit it’s your round cup of char horse play chimney pot old. Chip shop bonnet barney owt to do with me what a plonker hotpot loo that gormless off his nut a blinding shot Harry</p>
                <button>Read More <i className='bx bx-right-arrow-alt'></i></button>
            </div>
        </div>
        <div className="blog-side-area">
            <div className="search-box">
                <h2>Search Here</h2>
                <input type="text" placeholder='Search' />
                <i className='bx bx-search'></i>
            </div>
            <div className="popular-box">
                <h1>Popular Post</h1>
                <div className="post-1">
                    <img src={popularImage1} width={80} height={80} alt="" />
                    <div className="date-box">
                        <i className='bx bx-calendar'></i>
                        <p>July 26, 2024</p>
                    </div>
                    <h2>Wonderful of Ancient <br /> Civilisation A</h2>
                </div>
                <div className="post-2">
                    <img src={popularImage2} width={80} height={80} alt="" />
                    <div className="date-box">
                        <i className='bx bx-calendar'></i>
                        <p>July 26, 2024</p>
                    </div>
                    <h2>Wonderful of Ancient <br /> Civilisation A</h2>
                </div>
                <div className="post-3">
                    <img src={popularImage3} width={80} height={80} alt="" />
                    <div className="date-box">
                        <i className='bx bx-calendar'></i>
                        <p>July 26, 2024</p>
                    </div>
                    <h2>Wonderful of Ancient <br /> Civilisation A</h2>
                </div>
            </div>
            <div className="category-box">
                <h2>Category</h2>
                <a href="#">Adventure Travel Planning</a>
                <a href="#">Car Rental Services</a>
                <a href="#">Flight Booking</a>
                <a href="#">Group Travel Organisation</a>
                <a href="#">Insurance Services</a>
                <a href="#">Vacaation Packages</a>
            </div>
            <div className="tag-box">
                <h2>Popular Tags</h2>
                <div className="tags-container">
                <a href="#">Safety Guides</a>
                <a href="#">Solo Travel</a>
                <a href="#">Spa Retreats</a>
                <a href="#">Travel Planning</a>
                <a href="#">Travel Programs</a>
                <a href="#">Wine Tours</a>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BlogSection