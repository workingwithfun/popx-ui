import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const isValid = Object.values(form).every(
    (val) => val.trim() !== ""
  );

  return (
    <div className="app-container">
    <div className="mobile-frame signup-frame">
      <div className="signup-content">

        <h2 className="signup-title">
          Create your PopX account
        </h2>

        <div className="input-group">
          <input
            type="text"
            placeholder=" "
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          <label>Full Name <span className="required">*</span></label>
        </div>

        <div className="input-group">
          <input
            type="tel"
            placeholder=" "
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          <label>Phone Number <span className="required">*</span></label>
        </div>

        <div className="input-group">
          <input
            type="email"
            placeholder=" "
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          <label>Email Address <span className="required">*</span></label>
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder=" "
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          <label>Password <span className="required">*</span></label>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder=" "
            required
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          <label>Company Name <span className="required">*</span></label>
        </div>

        {/* Radio */}
<div className="radio-group">
  <p className="radio-label">Are you an Agency?<span className="required"> *</span></p>

  <div className="radio-options">
    <label className="radio-option">
      <input type="radio" name="agency" defaultChecked />
      <span className="custom-radio"></span>
      Yes
    </label>

    <label className="radio-option">
      <input type="radio" name="agency" />
      <span className="custom-radio"></span>
      No
    </label>
  </div>
</div>

      </div>

      {/* Bottom Button */}
      <button
      className="btn-primary signup-btn"
      onClick={() => navigate("/profile")}
    >
      Create Account
    </button>
    </div>
    </div>
  );
};

export default Signup;