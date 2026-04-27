import React, { useState } from 'react';

export const RegistrationForm = () => {
  const [formData, setFormData] = useState({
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

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email.includes('@'))  newErrors.email = 'Invalid email address';
    if (formData.password.length < 6) newErrors.password = 'Password must be 6+ chars';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (formData.phone.length < 10) newErrors.phone = 'Enter a valid phone number';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form Data Submitted:', formData);
      alert('Registration Successful!');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={{ textAlign: 'center' }}>Create Account</h2>
        
        <div style={styles.grid}>
          <InputField label="Full Name" name="name" value={formData.name} onChange={handleChange} />
          <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={errors.email} />
          <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
          <InputField label="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleChange} />
          
          <InputField label="Password" name="password" type="password" value={formData.password} onChange={handleChange} error={errors.password} />
          <InputField label="Confirm Password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
        </div>

        <InputField label="Address" name="address" value={formData.address} onChange={handleChange} />

        <div style={styles.grid}>
          <InputField label="City" name="city" value={formData.city} onChange={handleChange} />
          <InputField label="State" name="state" value={formData.state} onChange={handleChange} />
          <InputField label="Country" name="country" value={formData.country} onChange={handleChange} />
        </div>

        <button type="submit" style={styles.button}>Register</button>
      </form>
    </div>
  );
};

const InputField = ({ label, name, type = "text", value, onChange, error }) => (
  <div style={styles.inputGroup}>
    <label style={styles.label}>{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      style={{ ...styles.input, borderColor: error ? 'red' : '#ccc' }}
      required
    />
    {error && <span style={styles.errorText}>{error}</span>}
  </div>
);

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '40px', backgroundColor: '#f4f7f6', minHeight: '100vh' },
  form: { background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '600px' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  inputGroup: { marginBottom: '15px', display: 'flex', flexDirection: 'column' },
  label: { marginBottom: '5px', fontWeight: '600', fontSize: '14px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' },
  button: { width: '100%', padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', marginTop: '10px' },
  errorText: { color: 'red', fontSize: '12px', marginTop: '3px' }
};

