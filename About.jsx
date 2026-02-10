import React from "react";
import kannan from "../assets/kannan.jpg";
import "./About.css";

function About() {
  return (
    <div className="about-section">
      <div className="my-details">
        <div className="about-me">
          <h5>Introduction</h5>
          <h3>About me</h3>
        </div>
      </div>

      <div className="grid">
        <div className="profile-img">
          <img src={kannan} alt="Kannan" />
        </div>

        <div className="about-text">
          <p>
            I am an experienced Frontend Developer with over a decade of
            professional expertise in the field. Throughout my career, I have
            had the privilege of collaborating with prestigious organizations,
            contributing to their success and growth.
          </p>
          <div>
            <div className="sub-grid">
              <div className="card">
                <h2>Languages</h2>
                <div className="card-content">
                  <p>HTML</p>
                  <p>CSS</p>
                  <p>JavaScript</p>
                  <p>React JS</p>
                  <p>Next JS</p>
                </div>
              </div>

              <div className="card">
                <h2>Education</h2>
                <div className="card-content">
                  <p>B.E in Mechanical Engineering</p>
                </div>
              </div>

              <div className="card">
                <h2>Projects</h2>
                <div className="card-content">
                  <p>Built more than 5 projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
