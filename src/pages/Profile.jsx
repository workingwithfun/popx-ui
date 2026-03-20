import React from "react";
import { FaCamera } from "react-icons/fa";
const Profile = () => {
  return (
    <div className="app-container">
      <div className="mobile-frame">
        
        {/* Header */}
        <header className="profile-header">
          <h1 className="header-title">Account Settings</h1>
        </header>

        {/* Profile Section */}
        <div className="profile-content">

          <div className="user-info-row">
            
            {/* Profile Image */}
            <div className="image-container">
              <img
                src="https://t3.ftcdn.net/jpg/16/06/80/78/360_F_1606807867_RlJNJoHBniGLT1a88UuAIfkEnALRwUoW.jpg"
                alt="Profile"
                className="profile-img"
              />
              <div className="edit-icon">
  <FaCamera className="camera-icon" />
</div>
            </div>

            {/* User Details */}
            <div className="user-details">
              <h2 className="user-name">Marry Doe</h2>
              <p className="user-email">marry@gmail.com</p>
            </div>

          </div>

          {/* Bio */}
          <p className="profile-bio">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
            Dolore Magna Aliquyam Erat, Sed Diam
          </p>

        </div>

        {/* Bottom dashed sections */}
        
        <div className="footer-space"></div>

      </div>
    </div>
  );
};

export default Profile;