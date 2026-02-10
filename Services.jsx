import React from "react";
import "./Service.css";
export default function Services() {
  return (
    <div className="main-container">
      <div className="offer">
        <h4>What i offer</h4>
        <h1>My services</h1>
        <div className="USA">
          <p>
            I am a frontend developer from California, USA with 10 years of
            experience in multiple
          </p>
          <p>companies like Microsoft, Tesla and Apple.</p>
        </div>
        <div className="skill">
          <div className="design">
            <div className="web">
                <h2>Web design</h2>
                
                
                <p>Web development is the process of building, programming...</p>

                <h6>Read more <span>→</span></h6>
            </div>
             <div className="web">
                <h2>Mobile app</h2>
                
                
                <p>Web development is the process of building, programming...</p>

                <h6>Read more <span>→</span></h6>
            </div>
            
               <div className="web">
                <h2>UI/ UX design</h2>
                
                
                <p>Web development is the process of building, programming...</p>

                <h6>Read more <span>→</span></h6>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
