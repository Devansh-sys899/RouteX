import React from 'react'
import londonImage from '../../assets/london-img.jpg'
import './PageName.css'

const PageName = (props) => {
  return (
    <div className='page-name-container'>
        <img src={londonImage} alt="" />
        <div className="overlay"></div>
        <h1>{props.page}</h1>
        <p>Home <i className='bx bx-chevron-right'></i> {props.page}</p>
    </div>
  )
}

export default PageName