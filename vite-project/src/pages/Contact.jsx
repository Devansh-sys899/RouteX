import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import PageName from '../components/PageName/PageName'
import ContactForm from '../components/ContactForm/ContactForm'
import ContactInfo from '../components/ContactInfo/ContactInfo'
import Footer from '../components/Footer/Footer'

const Contact = () => {
  return (
    <div>
      <Navbar />
      <PageName  page = 'Contact'/>
      <ContactForm />
      <ContactInfo />
      <Footer />
    </div>

  )
}

export default Contact