import React from "react";
import "./Tail.css";

function Main() {
  return (
    <div className="main-section">
      
      <div className="name">
        <h2>Hi! I'm Kannan</h2>
      </div>

      <div className="sub-content">
        <h1>frontend web developer</h1>
      </div>

      <p className="frontend">
        I am a frontend developer from Chennai, kadayanallur with 1 year of
        experience in multiple companies like Hcl, Tesla and Apple.
      </p>

      <div className="contact">
        <div className="me">
          <button>
            contact me <span>→</span>
          </button>
        </div>

        <div className="my">
          <button>
            my resume 
            {/* <span>↓</span> */}
          </button>
        </div>
      </div>

    </div>
  );
}

export default Main;
