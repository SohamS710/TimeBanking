import React from "react";
import "./About.css";
import Clock from "./Clock";

const About = () => (
  <section className="about">
    <div className="about-text">
      <h1>
        Exchange Time,<br />
        <span>Not Money</span>
      </h1>
      <p>
        Join a community where people help each other by trading time and skills instead of currency.
      </p>
    </div>
    <div className="about-clock">
      <Clock />
    </div>
  </section>
);

export default About;
