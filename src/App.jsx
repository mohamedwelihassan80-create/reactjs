import { useState } from 'react'
import './App.css'
import About from './pages/about';
import { Contact } from './pages/contact';
import { Services } from './pages/services';
import { Home } from './pages/Home';
import { Routes, Route } from 'react-router-dom'
import { NotFound } from './pages/NotFound';


function App() {
 return (
   <div>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/services' element={<Services />} />
      <Route path='*' element={<NotFound />} />

    </Routes>

   </div>
 )
}
export default App; 