import React from 'react'
import { Pass } from '../App'
import { InputData } from './FormContext'

export default function FormFeild1() {
    const {formData, setFormData, isDarkMode} = React.useContext(Pass)
  return (
      <div>
          <InputData
              label="Name:"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <InputData
              label="Email:"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <InputData
              label="Phone Number:"
              name="phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
          <InputData
              label="Password:"
              name="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <InputData
              label="Confirm Password:"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
          />
      </div>
  )
}

