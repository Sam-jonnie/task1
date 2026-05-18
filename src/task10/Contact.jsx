import React from 'react'
import './index.css'

export default function Contact() {
  return (
    <div className='containerz card'>
      <p className='caption'><strong>Get in Touch:</strong> Have a project in mind? We’d love to hear from you.</p>
      <p className='caption'><strong>Email:</strong> hello@yourbusiness.com</p>
      <p className='caption'><strong>Phone:</strong> +1 (555) 123-4567</p>
      <p className='caption'><strong>Office:</strong> 123 Innovation Way, Tech City, NY 10001</p>
      <form className='contact-form'>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
        <input type="text" placeholder="Subject" />
        <textarea placeholder="Message"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  )
}
