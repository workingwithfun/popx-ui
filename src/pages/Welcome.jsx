import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="app-container">
      <div className="mobile-frame">
        <div>
          <h2 className="title">Welcome to PopX</h2>
          <p className="subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <button 
  className="btn-primary"
  onClick={() => navigate("/signup")}
>
  Create Account
</button>

          <button
          className="btn-secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;