import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./Context/AppContext.js";
import HeaderForAll from "./Header.js";
import FooterForAll from "./Footer.js"; // Import the footer component
import FrontPage from "./FrontPage/FrontPage.js";
import TimeSheet from "./TimeSheet/TimeSheet.js";
import SignOut from "./SignOut/SignOut.js";
import Resources from "./Resources/Resources.js";
import AuthPageWrapper from "./Login/AuthPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FrontPage />,
  },
  {
    path: "/timesheet",
    element: <TimeSheet />,
  },
  {
    path: "/login",
    element: <AuthPageWrapper />,
  },
  {
    path: "/signout",
    element: <SignOut />,
  },
  {
    path: "/resources",
    element: <Resources />,
  },
  {
    path: "feedback",
    element: <p>to add</p>,
  },
  {
    path: "/profile",
    element: <p>to add</p>,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <HeaderForAll />
      <RouterProvider router={router} />
      <FooterForAll /> {/* Add FooterForAll here to display it on every page */}
    </AuthProvider>
  </React.StrictMode>
);
