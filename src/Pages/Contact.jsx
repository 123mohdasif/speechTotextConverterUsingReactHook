import React from 'react';
import './Contact.css'; // optional if you want to style

const Contact = () => {
  return (
    <div className="contact-page">
      <h2>Contact Me</h2>
      <p>You can reach out to me via any of the platforms below:</p>

      <div className="social-boxes">
        <div className="box">
          <a href="https://github.com/123mohdasif" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        <div className="box">
          <a href="https://www.linkedin.com/in/mohammad-asif-886876265/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <div className="box">
          <a href="" target="" rel="noreferrer">
            Twitter
          </a>
        </div>
        <div className="box">
          <a href="" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
