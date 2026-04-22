import React from 'react';
import './Profile.css';
import profilePhoto from '../assets/sam_id_image.jpg'; // Path to your image

const Profile = () => {
  return (
    <div className="profile-container">
      <h1>Samuel Jonathan R</h1>  
      <hr/>

      <h2>About Me</h2>
      <p>
        Hello! I'm Samuel Jonathan R, a <b>fullstack developer</b> with a passion for creating <i>efficient</i> and <mark>scalable</mark> web applications. 
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto illum nulla ab quidem dicta voluptatibus, nihil labore quod quibusdam. 
        Ipsam incidunt cumque architecto, beatae possimus, obcaecati aliquid sapiente ducimus numquam harum assumenda dignissimos eius rem laboriosam.
      </p>

      <h2>Education</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Course</th>
            <th>College</th>
            <th>Year</th>
            <th>CGPA</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fullstack Development</td>
            <td>NxtWave</td>
            <td>2024-2025</td>
            <td>8.6</td>
          </tr>
        </tbody>
      </table>

      <h2>Skills</h2>
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Python</li>
        <li>React</li>
        <li>Node.js</li>
        <li>MongoDB</li>
      </ul>

      <h2>Hobbies</h2>
      <ol>
        <li>Coding</li>
        <li>Traveling</li>
        <li>Playing Music</li>
        <li>Photography</li>
      </ol>

      <h2>My Photo</h2>
      <img src={profilePhoto} width="150" alt="Profile Photo" />

      <h2>Connect With Me</h2>
      <a href="https://www.linkedin.com/in/samuel-jonathan-r-12345678/" target="_blank" rel="noreferrer">LinkedIn</a>
      <br />
      <a href="https://github.com/samuel-jonathan-r" target="_blank" rel="noreferrer">GitHub</a>
    </div>
  );
};

export default Profile;
