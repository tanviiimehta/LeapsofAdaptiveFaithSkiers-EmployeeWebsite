import React from "react";
import "./homepage.css";

const HomePage = () => {
  const navigateToLogin = () => {
    window.location.href = "/login";
  };

  return (
    <div className="homepage-container">
      <div className="wind-swirls"></div>
      <div className="snowflake">❅</div>
      <div className="snowflake">❆</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❅</div>
      <div className="snowflake">❆</div>
      <div className="main">
        <main className="main-content">
          <h1 className="main-title">
            Welcome to Leaps of Faith Adaptive Skiers
          </h1>
          <p className="sub-title">
            Empowering individuals through adaptive skiing adventures!
          </p>

          <div className="login-buttons">
            <button className="login-button" onClick={navigateToLogin}>
              Log In
            </button>
            <button
              className="login-button new-member-button"
              onClick={navigateToLogin}
            >
              New Member
            </button>
          </div>
        </main>

        <p className="additional-info">
          Teaching people of all ages and disabilities beyond waterski, snow
          ski, and soar beyond the boundaries!
        </p>
      </div>
    </div>
  );
};

export default HomePage;
