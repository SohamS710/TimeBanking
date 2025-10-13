import React from "react";
import "./About.css";
import Clock from "./Clock";

const About = () => {
  return (
    <div className="about-page">
      <div className="about-text-content">
        {/* Flex container for heading and clock */}
        <div className="heading-clock-wrapper">
          <h1>
            Exchange Time,<br />
            <span>Not Money</span>
          </h1>

          <div className="about-clock">
            <Clock />
          </div>
        </div>

        <p>
          Join a community where people help each other by trading time and skills instead of currency.
        </p>
      </div>

      {/* Add the 'id' here to create a target for scrolling */}
      <section id="features" className="features">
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
