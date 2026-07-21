import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  /*
  {
    _id: user._id,
    name: user.name,
    position: user.position,
    email: user.email,
    isAdmin: user.isAdmin,
    createdAt: user.createdAt,
    profilePicture: user.profilePicture
  }
  */

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // Fetch user data if token is present
      axios
        .get(`${process.env.REACT_APP_API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => {
          setUser(response.data);
        })
        .catch((error) => {
          console.error("Failed to fetch user data:", error);
          localStorage.removeItem("token");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (username, password) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/users/login`,
        {
          email: username,
          password: password,
        }
      );

      console.log("Login Successful", response.data);
      localStorage.setItem("token", response.data.token);

      setUser(response.data);
      return true;
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      return false;
    }
  };

  const signup = async (username, email, password) => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/users/signup`,
        {
          username,
          email,
          password,
        }
      );

      console.log("Signup Successful", response.data);
      localStorage.setItem("token", response.data.token);

      setUser(response.data);
      return true;
    } catch (error) {
      console.error("Signup failed:", error.response?.data || error.message);
      return false;
    }
  };

  const signout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, signout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Export the context itself so it can be used by other components
export const useAuth = () => React.useContext(AuthContext);
