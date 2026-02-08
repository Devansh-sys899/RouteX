import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import BlogSection from '../components/BlogSection/BlogSection'
import PageName from '../components/PageName/PageName'
import Footer from '../components/Footer/Footer'

const Blog = () => {
  return (
    <div>
      <Navbar />
      <PageName page = 'Blog'/>
      <BlogSection />
      <Footer />
    </div>
  )
}

export default Blog