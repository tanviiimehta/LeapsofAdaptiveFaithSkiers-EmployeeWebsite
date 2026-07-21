import React, { useState, createContext, useContext } from "react";
import { useAuth, AuthProvider } from "../Context/AppContext";
import "./auth.css";

// Fallback UI Components
const FallbackAlert = ({ children }) => (
  <div className="p-4 mb-4 text-red-700 bg-red-100 rounded-lg">{children}</div>
);

const FallbackButton = ({
  children,
  variant = "default",
  disabled = false,
  ...props
}) => {
  const baseStyle = "px-4 py-2 rounded-md font-medium transition-colors";
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    ghost: "text-gray-700 hover:bg-gray-100",
    outline: "border border-gray-300 hover:bg-gray-50",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

const FallbackInput = (props) => (
  <input
    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    {...props}
  />
);

const FallbackCard = ({ children }) => (
  <div className="bg-white rounded-lg shadow-lg form">{children}</div>
);

const FallbackCardHeader = ({ children }) => (
  <div className="px-6 py-4 border-b border-gray-200">{children}</div>
);

const FallbackCardContent = ({ children }) => (
  <div className="px-6 py-4 fromcontent">{children}</div>
);

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();

  const handleError = (message) => {
    setError(message);
    setTimeout(() => setError(""), 5000);
  };
  return (
    <div className="min-h-screen flex items-center bg-gradient-to-br from-indigo-100 to-blue-100 py-12 px-4">
      {user ? (
        <FallbackCard>
          <FallbackCardContent>
            <h2 className="text-2xl font-bold text-center mb-4">
              Welcome, {user.username}!
            </h2>
            <LogoutButton />
          </FallbackCardContent>
        </FallbackCard>
      ) : (
        <FallbackCard>
          <FallbackCardHeader>
            <div className="bg-gray-100 p-1 rounded-lg justify-center">
              <FallbackButton
                variant={isLogin ? "default" : "ghost"}
                onClick={() => setIsLogin(true)}
              >
                Login
              </FallbackButton>
              <FallbackButton
                variant={!isLogin ? "default" : "ghost"}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </FallbackButton>
            </div>
          </FallbackCardHeader>
          <FallbackCardContent>
            {error && <FallbackAlert>{error}</FallbackAlert>}
            {isLogin ? (
              <LoginForm onError={handleError} />
            ) : (
              <SignupForm onError={handleError} />
            )}
          </FallbackCardContent>
        </FallbackCard>
      )}
    </div>
  );
};

const LoginForm = ({ onError }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const success = await login(formData.username, formData.password);

      if (!success) {
        onError("Invalid credentials. Please try again.");
      }
    } catch (err) {
      onError(err.message || "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-2">
        <FallbackInput
          id="username"
          name="username"
          type="text"
          required
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        <FallbackInput
          id="password"
          name="password"
          type="password"
          required
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>
      <FallbackButton type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign in"}
      </FallbackButton>
    </form>
  );
};

const SignupForm = ({ onError }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();

  const validateForm = () => {
    const newErrors = {};

    if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters long";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      onError(Object.values(newErrors).join(". "));
      return false;
    }

    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      await signup(formData);
    } catch (err) {
      onError(err.message || "An error occurred during signup");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-2">
        <FallbackInput
          name="username"
          type="text"
          required
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        <FallbackInput
          name="email"
          type="email"
          required
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <FallbackInput
          name="password"
          type="password"
          required
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <FallbackInput
          name="confirmPassword"
          type="password"
          required
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
      </div>
      <FallbackButton type="submit" disabled={loading}>
        {loading ? "Creating account..." : "Create account"}
      </FallbackButton>
    </form>
  );
};

const LogoutButton = () => {
  const { signout } = useAuth();
  return (
    <FallbackButton onClick={signout} variant="outline" className="w-full">
      Sign Out
    </FallbackButton>
  );
};

const AuthPageWrapper = () => (
  <AuthProvider>
    <AuthPage />
  </AuthProvider>
);

export default AuthPageWrapper;
