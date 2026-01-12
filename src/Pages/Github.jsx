import React from "react";
import "./Github.css"; // Import the CSS

const Github = () => {
  return (
    <div className="github-container">
      {/* Deep stars layer */}
      <div className="star-layer"></div>

      {/* Card */}
      <div className="github-card">
        <img
          src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
          alt="GitHub Logo"
          className="github-image"
        />
        <h2 className="github-title">My GitHub</h2>
        <p className="github-description">
          Explore my repositories, open-source projects, and contributions.
        </p>
        <a
          href="https://github.com/123mohdasif"
          target="_blank"
          rel="noopener noreferrer"
          className="github-btn"
        >
          Visit GitHub Profile
        </a>
      </div>
    </div>
  );
};

export default Github;
