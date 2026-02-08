import React from 'react'
import { BrowserRouter as Router , Routes , Route , Link} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Visa from './pages/Visa'
import Application from './pages/Application'


const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/about' element={<About />}></Route>
          <Route path='/blog' element={<Blog />}></Route>
          <Route path='/contact' element={<Contact />}></Route>
          <Route path='/visa' element={<Visa />}></Route>
          <Route path='/application' element={<Application />}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App