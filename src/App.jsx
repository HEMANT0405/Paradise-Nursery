import React from "react";
import "./App.css";

function App() {
  const handleGetStarted = () => {
    window.location.href = "/plants";
  };

  return (
    <div className="home-page">
      <div className="home-content">
        <h1>Paradise Nursery</h1>

        <p>Bring Nature Home</p>

        <button
          className="get-started-button"
          onClick={handleGetStarted}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
