import React from "react";
import "./Hero.css";

export const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>New Arrivals Only</h2>
        <div>
          <div className="hero-hand-icon">
            <p>New</p>
            <img src="/hand_icon.png" alt="hand icon" /> {/* from public folder */}
          </div>
          <p>Collection for Everyone</p>
        </div>

        <div className="hero-latest-btn">
          <div>Latest Collections</div>
          <img src="/arrow.png" alt="arrow icon" /> {/* from public folder */}
        </div>
      </div>

      <div className="hero-right"></div>
      <img src="/hero_image.png" alt="hero" /> {/* from public folder */}
    </div>
  );
};

export default Hero;
