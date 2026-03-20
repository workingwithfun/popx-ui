import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const navigate = useNavigate();
  const isValid = email.trim() !== "" && password.trim() !== "";

  return (
    <div className="app-container">
    <div className="mobile-frame login-frame">
      <div className="login-content">
        <h2 className="login-title">
          Signin to your PopX account
        </h2>

        <p className="login-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <div className="input-group">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder=" "
          />
          <label>Email Address <span className="required">*</span></label>
        </div>

        <div className="input-group">
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder=" "
          />
          <label>Password <span className="required">*</span></label>
        </div>

        <button
  className={`btn-primary login-btn ${!isValid ? "disabled-btn" : ""}`}
  onClick={() => navigate("/profile")}
>
  Login
</button>
         
      </div>
    </div>
    </div>
  );
};

export default Login;