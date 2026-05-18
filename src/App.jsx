import React, { useContext, createContext, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ProfileCard from './task1/profile'
import Product from './task2/task2'
import Counter from './task3/counter'
import ConditionalRen from './task3/conditionalRen'
import { RegistrationForm } from './task4/form'
import FetchAPI from './task6/FetchAPI'
import ImageContainer from './task7/task7'
import Context from './task8/Context'
import TrafficLight from './task9/TrafficLight'
import TrafficLight2 from './task9/TraficLight2'

import Home from './task10/Home'
import Services from './task10/Services'
import Contact from './task10/Contact'
import About from './task10/About'
import Profile from './task10/Profile'
import Web from './task10/Web'
import UiUx from './task10/UiUx'
import AppDev from './task10/AppDev'
export const Pass = createContext()

import HomePage from './task11/HomePage'
import UserDetails from './task11/UserDetails'

import ChatContainer from './task12/ChatContainer'
import TicTacToe from './task13/TicTacToe'
import ProductFilter from './task14/ProductFilter'
import UserCardDetails from './task15/UserCardDetails'

import Task16 from './task16/Crud'
import Crud from './task16/Crud';

export default function App() {
  // const [formData, setFormData] = useState({
  //   name: '',
  //   email: '',
  //   phone: '',
  //   password: '',
  //   confirmPassword: '',
  //   address: '',
  //   city: '',
  //   state: '',
  //   country: '',
  //   zipCode: ''
  // })

  const [activeTab, setActiveTab] = useState('home');
  
  return (
    <Crud />
    // <UserCardDetails />
    // <ProductFilter />
    // <TicTacToe />
    // <ChatContainer /> 
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/homepage" element={<HomePage />} />
    //     <Route path="/homepage/:id" element={<UserDetails />} />
    //   </Routes>
    // </BrowserRouter>
    // <BrowserRouter>
    // <div className='app-container'>
    //     <nav>
    //       <ul className='nav-list-header'>
    //         <li onClick={() => setActiveTab('home')}><Link className={ `head-link ${activeTab === 'home' ? 'active' : ''}` } to="/">Home</Link></li>
    //         <li onClick={() => setActiveTab('services')}><Link className={ `head-link ${activeTab === 'services' ? 'active' : ''}` } to="/services">Services</Link></li>
    //         <li onClick={() => setActiveTab('contact')}><Link className={ `head-link ${activeTab === 'contact' ? 'active' : ''}` } to="/contact">Contact</Link></li>
    //         <li onClick={() => setActiveTab('about')}><Link className={ `head-link ${activeTab === 'about' ? 'active' : ''}` } to="/about">About</Link></li>
    //         <li onClick={() => setActiveTab('profile')}><Link className={ `head-link ${activeTab === 'profile' ? 'active' : ''}` } to="/profile">Profile</Link></li>
    //       </ul>
    //     </nav>
    //     <Routes>
    //       <Route path="" element={<Home />} />
    //       <Route path="/about" element={<About />} />
    //       <Route path="/services" element={<Services />}>
    //         <Route path="WebDev" element={<Web />} />
    //         <Route path="UiUx" element={<UiUx />} />
    //         <Route path="AppDev" element={<AppDev />} />
    //       </Route>
    //       <Route path="/contact" element={<Contact />} />
    //       <Route path="/profile" element={<Profile />} />
    //     </Routes>
    // </div>
    //   </BrowserRouter>
    // <TrafficLight2 />
    // <TrafficLight />
    // <Pass.Provider value={{formData, setFormData, isDarkMode, setIsDarkMode}}>
    //   <Context />
    // </Pass.Provider>
    // <ImageContainer />
    // <FetchAPI/>
    // <RegistrationForm />
    // <ConditionalRen />
    // <Counter />
    // <Product  />
    // <ProfileCard/ >
  )
}

