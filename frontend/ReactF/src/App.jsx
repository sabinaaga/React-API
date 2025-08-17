import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navigation from './components/layout/Navigation'
import Contact from './pages/Contact'
import About from './pages/About'
import Employes from './pages/Employes'


function App() {


  return (
    <Router>
       <div className='app'>
        <header>
          <Navigation/>
        </header>
     <Routes>
          <Route path='/' element={<Home/>}/>
                    <Route path='/contact' element={<Contact/>}/>
          <Route path='/about' element={<About/>}/>
                    <Route path='/employes' element={<Employes/>}/>


     </Routes>
     <footer>

     </footer>
    </div>
    </Router>
    
  )
}

export default App
