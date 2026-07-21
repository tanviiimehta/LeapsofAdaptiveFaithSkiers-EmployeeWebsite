import React from "react";
import "./profile.css";

const EmployeePage = () => {
   const navigateToLogin = () => {
      window.location.href = "/login";
   };

   return (
      <div className="container-wrapper">

         <div id="left">
            <div className="image-container">
               <img src="profile.png" alt="Default Profile Picture" width="100"/>
            </div>
            <h2>FirstName LastName</h2>

            <button className="box-button">View Profile</button>
            <button className="box-button">Timesheets</button>
            <button className="box-button">Schedule</button>
            <button className="box-button">My Team</button>
            <button className="box-button">Log Out</button>
         </div>

         <div id="right">
            <div className="info-container">
               <h2>Personal Info</h2>
            </div>
            <div className="info-container">
               <h2>Contact Info</h2>
            </div>
            <div className="info-container">
               <h2>Employment</h2>
            </div>
            <div className="info-container">
               <h2>Demographics</h2>
            </div>
            <div className="info-container">
               <h2>Addresses</h2>
            </div>
            <div className="info-container">
               <h2>Other Info</h2>
            </div>
         </div>
      </div>
   );
};

export default EmployeePage;