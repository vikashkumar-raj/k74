import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Project'
import Stair from './components/agence/common/Stair'; // or wherever the component is located



const App = () => { 

  return (
    <div className='overflowx-hidden'>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/agence' element={<Agence />}/>
        <Route path='/project' element={<Projects />}/>
      </Routes>
    </div>
  )
}

export default App