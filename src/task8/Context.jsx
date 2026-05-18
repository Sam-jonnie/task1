import React from 'react'
import FormContext from './FormContext'
import { Pass } from '../App'
import './context.css'

export default function Context() {
  const { isDarkMode, setIsDarkMode } = React.useContext(Pass)
  return (
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>
        <h1 className={isDarkMode ? 'dark-heading' : 'light-heading'}>Application Form</h1>
        <FormContext />
          <button className={isDarkMode ? 'dark-button' : 'light-button'} onClick={() => setIsDarkMode(!isDarkMode)}>{ isDarkMode? "Light Mode" : "Dark Mode"}</button>
    </div>
  )
}