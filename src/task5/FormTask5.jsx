import React, { useState } from 'react'
import './index.css'

export default function FormTask5() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: '',
        address: '',
        city: '',
        state: '',
        country: '',
        zipCode: ''
    });

    const [error, setError] = useState({});

    const handleChange = (e) => { 
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (error[name]) {
            setError({ ...error, [name]: '' });
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        let newError = {};
        if (!formData.email.includes('@')) {
            newError.email = '*Invalid email address';
        }
        if (formData.password.length < 6) {
            newError.password = '*Password must be at least 6 characters';
        }
        if (formData.password !== formData.confirmPassword) {
            newError.confirmPassword = '*Passwords do not match';
        }
        if (formData.phoneNumber.length < 10) {
            newError.phoneNumber = '*Enter a valid phone number';
        }
        setError(newError);
        if (Object.keys(newError).length === 0) {
            console.log('Form Data Submitted:', formData);
            alert('Registration Successful!');
            setFormData({
                name: '',
                email: '',
                phoneNumber: '',
                password: '',
                confirmPassword: '',
                address: '',
                city: '',
                state: '',
                country: '',
                zipCode: ''
            });
            setError({});
        }
    }   

  return (
    <div>
          <h1 className='form-heading'>Form</h1>
          <form onSubmit={handleSubmit} className='form-el'>
            <InputData label="Name:" name="name" value={formData.name} onChange={handleChange}/>
            <InputData label="Email:" name="email" type="email" value={formData.email} onChange={handleChange} error={error.email}/>
            <InputData label="Phone Number:" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} error={error.phoneNumber}/>
            <InputData label="Password:" name="password" type='password' value={formData.password} onChange={handleChange} error={error.password}/>
            <InputData label="Confirm Password:" name="confirmPassword" type='password' value={formData.confirmPassword} onChange={handleChange} error={error.confirmPassword}/>
            <InputData label="Address:" name="address" value={formData.address} onChange={handleChange}/>
            <InputData label="City:" name="city" value={formData.city} onChange={handleChange}/>
            <InputData label="State:" name="state" value={formData.state} onChange={handleChange}/>
            <InputData label="Country:" name="country" value={formData.country} onChange={handleChange}/>
            <InputData label="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleChange} />
            <button type='submit' className='submit-btn'>Submit</button>
          </form>
    </div>
  )
}

const InputData = ({label, name, type="text", value, onChange, error}) => (
    <div className='input-container'>
        <label className='input-label'>{label}</label>
        <input
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            className='input-el'
            required
        /><br />
        {error && <span style={{color: 'red'}}>{error}</span>}
    </div>
);
