import React from 'react';
import './Home.css';
import voices from '../assets/voices.jpg'; // Assuming you have an image in assets folder

const Home = () => {
  return (
    <div className='home-page'>
      <img src={voices} alt="Centered" className="centered-image" />
    </div>
  );
};

export default Home;
