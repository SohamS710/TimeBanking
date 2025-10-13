import React from "react";
import "./About.css";
import Clock from "./Clock";

const About = () => {
  return (
    // This is your main gray box container
    <div className="about-page"> 
      
      {/* 1. HERO CONTENT (Exchange Time, Not Money + description) */}
      <div className="about-text-content"> {/* New wrapper for just the text part */}
        <h1>
          Exchange Time,<br />
          <span>Not Money</span>
        </h1>
        <p>
          Join a community where people help each other by trading time and skills instead of currency.
        </p>
      </div>

      {/* 2. CLOCK - It's absolutely positioned, so its placement depends on CSS */}
      <div className="about-clock">
        <Clock />
      </div>

      {/* 3. NEW FEATURES SECTION - Placed directly in the .about-page container
         and styled to appear below the text. */}
      <section className="features">
        <h2>Features</h2>
        <div className="feature-list">
          <div className="feature">
            <h3>Time Tracking</h3>
            <p>Keep track of your earned and spent hours.</p>
          </div>
          <div className="feature">
            <h3>Service Exchange</h3>
            <p>Offer your skills and get help from others.</p>
          </div>
          <div className="feature">
            <h3>Community</h3>
            <p>Connect with like-minded people in your area.</p>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default About;
