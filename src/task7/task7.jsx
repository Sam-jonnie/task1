import React, { useState, useRef } from 'react';
import './task7.css';

const ImageContainer = () => {
  const [image, setImage] = useState("");
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const fileInputRef = useRef("");

  const handleImageUpload = (e) => {
      const file = e.target.files[0];      
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleLike = () => {
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
    setIsLiked(!isLiked);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setComments([...comments, inputValue]);
      setInputValue("");
    }
  };

  return (
    <div className="card-container">
      <div className="upload-section">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleImageUpload} 
          accept="image/*" 
          hidden 
        />
        <button className="upload-btn" onClick={() => {
            fileInputRef.current.click();
            setComments([]);
            setLikes(0);
            setIsLiked(false);
        }}>
          {image ? "Change Image" : "Upload Image"}
        </button>
      </div>

      {image && (
        <div className="image-card">
          <div className="image-preview">
            <img src={image} alt="Uploaded content" />
          </div>

          <div className="interaction-bar">
            <button 
              className={`like-btn ${isLiked ? 'active' : ''}`} 
              onClick={handleLike}
            >
              ❤️ {likes}
            </button>
          </div>

          <div className="comment-section">
            <form onSubmit={handleAddComment} className="comment-form">
              <input 
                type="text" 
                placeholder="Write a comment..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button type="submit">Post</button>
            </form>

            <div className="comments-list">
              {comments.map((comment, index) => (
                <div key={index} className="comment-item">
                  <strong>User:</strong> {comment}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageContainer;
