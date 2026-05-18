import React from 'react'
import { Pass } from '../App'
import { InputData } from './FormContext'

export default function FormFeild2() {
    const {formData, setFormData} = React.useContext(Pass)
  return (
      <div>
            <InputData
              label="Address:"
              name="address"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
            <InputData
              label="City:"
              name="city"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
            />
            <InputData
              label="State:"
              name="state"
              value={formData.state}
              onChange={(e) => setFormData({...formData, state: e.target.value})}
            />
            <InputData
              label="Country:"
              name="country"
              value={formData.country}
              onChange={(e) => setFormData({...formData, country: e.target.value})}
            />
            <InputData
              label="Zip Code:"
              name="zipCode"
              value={formData.zipCode}
              onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
            />
      </div>
  )
}

