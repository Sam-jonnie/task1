import React, { useState } from 'react'
import './task12.css'

export default function ChatContainer() {
    const [message, setMessage] = useState('')
    const [chatHistory, setChatHistory] = useState([])

    const handleSendMessage = (e) => {
        e.preventDefault()
        
        if (message.trim()) {
            const newMessage = {
                text: message,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setChatHistory([...chatHistory, newMessage])
            setMessage('')
        }
    }

    return (
        <div className="chat-outside-container">
            <form className="chat-container" onSubmit={handleSendMessage}>
                <input 
                    className="chat-input" 
                    type="text" 
                    placeholder='Type your message...' 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)} 
                />
                <button type="submit" className="send-btn">Send</button>
            </form>

            <div className='chat-history-container'>
                {chatHistory.map((msg, index) => (
                    <div className='chat-history-item' key={index}>
                        <p className='chat-history-content'>{msg.text}</p>
                        <span className='chat-timestamp'>{msg.time}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
