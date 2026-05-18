import React from 'react'
import { Link, Outlet } from 'react-router-dom';
import './index.css'

export default function Services() {
  return (
    <div className='containerz'>
      <h1 className='heading'>Our Services</h1>
      <p className='caption'>We offer a comprehensive suite of services to help your business thrive in the digital age.</p>
      <ul className='services-list'>
        <Link to= 'WebDev' className='service-link'><li>Web Development</li></Link>
        <Link to= 'UiUx' className='service-link'><li>UI/UX Design</li></Link>
        <Link to= 'AppDev' className='service-link'><li>App Development</li></Link>
      </ul>
      <Outlet />
    </div>
  )
}
