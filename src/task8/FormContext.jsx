import React from 'react'
import FormFeild1 from './FormFeild1'
import FormFeild2 from './FormFeild2'
import { Pass } from '../App'

export default function FormContext() {
  const {setFormData, isDarkMode} = React.useContext(Pass)
  return (
    <div>
        <form onSubmit={(e) => {
            e.preventDefault();
              alert('Form submitted!');
              setFormData({
                name: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
                address: '',
                city: '',
                state: '',
                country: '',
                zipCode: ''
              });
        }}>
            <FormFeild1 />
            <FormFeild2 />
            <button className={isDarkMode ? 'dark-button' : 'light-button'} type="submit">Submit</button>
        </form>
    </div>
  )
}

export const InputData = ({ label, name, type = "text", value, onChange }) => (
    
    <div>
        <label>{label} </label>
        <input
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            required
        /><br />
    </div>
);
