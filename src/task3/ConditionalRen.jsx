import React, { useState } from 'react';

export default function AuthStatus() {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const toggleLogin = () => {
    setIsUserLoggedIn(!isUserLoggedIn);
  };

  const buttonEl = {
    backgroundColor: "#24A0ED",
    borderRadius: "14px",
    padding: "10px 20px",
    color: "#ffffff",
    border: "none",
    fontSize: "20px",
    marginTop: "15px"
  };

  return (
    <div style={{ padding: '20px', backgroundColor: "lightgrey", display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      {isUserLoggedIn ? (
        <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
          <h1 >Welcome Back!</h1>
          <p>Glad to see you again.</p>
        </div>
      ) : (
        <div>
          <h1>Please Login</h1>
          <p>Sign in to access your account.</p>
        </div>
      )}
      
      <button style={buttonEl} onClick={toggleLogin}>
        {isUserLoggedIn ? 'Logout' : 'Login'}
      </button>
    </div>
  );
}
