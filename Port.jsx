import React from "react";
import "./Port.css";
import Logo from "../assets/logo.jpg";
import Moblie from "../assets/Mobile.jpg";
import Loptop from "../assets/loptop.jpg";

function Port() {
  return (
    <div className="portfolio-section">
      <div className="portfolio-header">
        <h4>My Portfolio</h4>
        <h1>My Latest Work</h1>
        <div className="portfolio-text">
          <p>
            Welcome to my web development portfolio! Explore a collection of
            projects showcasing my
          </p>
          <p>expertise in front-end development.</p>
        </div>
      </div>
      <div className="img-port">
        <img src={Logo} />
        <img src={Moblie} />
        <img src={Loptop} />
      </div>
    </div>
  );
}

export default Port;
