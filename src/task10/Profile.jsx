import React from 'react'
import './index.css'

export default function Profile() {
  return (
    <div className='containerz card'>
      <p className='caption'><strong>User Dashboard:</strong> Welcome back!</p>
      <p className='caption'><strong>Account Settings:</strong> Update your personal information and notification settings.</p>
      <p className='caption'><strong>Order History:</strong> View your recent transactions and download invoices.</p>
      <p className='caption'><strong>Saved Items:</strong> Access your bookmarks and favorite services in one place.</p>
    </div>
  )
}
