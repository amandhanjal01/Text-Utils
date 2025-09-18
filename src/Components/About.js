import React, { useState } from "react";

const About = () => {
  const [mystyle, setmystyle] = useState({
    backgroundColor: "black",
    color: "white",
  
    transition: "all 0.3s ease-in-out"
  });

  const [btntext, setbtntext] = useState("Disable dark mode");

  const toggledark = () => {
    console.log("Toggle button clicked");
    if (mystyle.color === "white") {
      setmystyle({
        backgroundColor: "white",
        color: "black",
        transition: "all 0.3s ease"
      });
      setbtntext("Enable dark mode");
    } else {
      setmystyle({
        backgroundColor: "black",
        color: "white",
        transition: "all 0.3s ease"
      });
      setbtntext("Disable dark mode");
    }
  };

  return (
    <>
      <div className="container" style={mystyle}>
        <h1>About Us</h1>

        <div className="accordion accordion-flush" id="accordionFlushExample">
          {[1, 2, 3].map((num) => (
            <div className="accordion-item" key={num}>
              <h2 className="accordion-header">
                <button
                  style={mystyle}
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#flush-collapse${num}`}
                  aria-expanded="false"
                  aria-controls={`flush-collapse${num}`}
                >
                  Accordion Item #{num}
                </button>
              </h2>
              <div
                id={`flush-collapse${num}`}
                className="accordion-collapse collapse"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body" style={mystyle}>
                  Placeholder content for accordion item #{num}.
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="my-3">
          <button
            type="button"
            className="btn btn-dark"
            onClick={toggledark}
          >
            {btntext}
          </button>
        </div>
      </div>
    </>
  );
};

export default About;
