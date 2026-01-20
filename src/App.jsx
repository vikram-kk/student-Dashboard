import React from 'react'
import Navbar from './components/Navbar'
import { Route,Routes } from 'react-router-dom'
import Students from '../src/pages/Students'
import Home from '../src/pages/Home'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/student' element={<Students/>}/>
    </Routes>
    </>
  )
}

export default App