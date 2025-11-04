// import Login1 from "./Login1";

// If Login.css is next to this file: use "./Login.css"
// If Login.css is in src/ root: use "../../Login.css"
import "../../Login.css"

import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { LoginContext } from "../../context/LoginContext";
import { login } from "../../apis/backend";

export type User = {
  username: string;
  password: string;
};

type SignUpUser = {
  name: string;
  email: string;
  password: string;
};

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { user, setUser, isLoggedIn, setIsLoggedIn } = useContext(LoginContext);

  const [formData, setFormData] = useState<User>({
    username: "",
    password: "",
  });

  const [signUpData, setSignUpData] = useState<SignUpUser>({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState<string>("");

  // UI state for double-slider (Sign In / Sign Up)
  const [isRightPanelActive, setIsRightPanelActive] = useState<boolean>(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    console.log("User", user);
    const lowerCaseName: string = formData.username.toLowerCase();
    if (
      lowerCaseName === "admin@rasp.com" &&
      formData.password === "admin@123"
    ) {
      console.log("User inside useEffect", user);
      setIsLoggedIn(true);
      console.log("Is user Logged In:", isLoggedIn);
    } else {
      setIsLoggedIn(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData]);

  // Email validation for login
  const isEmailValid = () => emailRegex.test(formData.username);

  // Password validation for login
  const isPasswordValid = () => formData.password.length >= 6;

  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Normalize username to lowercase
    const lowerCaseName: string = formData.username.toLowerCase();
    const loginObj: User = {
      username: lowerCaseName,
      password: formData.password,
    };

    setFormData(loginObj);

    try {
      const res = await login(loginObj);

      const jwt = getCookie("jwt");
      const accessToken = getCookie("access_token");
      const refreshToken = getCookie("refresh_token");

      console.log("jwt token details", jwt, accessToken, refreshToken);

      if (!res) {
        setError("Invalid username or password. Please try again.");
        return;
      }

      navigate("/page1");
    } catch (e) {
      console.error("Error in login:", e);
      setError("Something went wrong. Please try again.");
    }
  };

  const handleSignUpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Sign Up data:", signUpData);
    // TODO: call registration API here
    setIsRightPanelActive(false);
  };

  const handleSignUpClick = () => {
    setIsRightPanelActive(true);
    setError("");
  };

  const handleSignInClick = () => {
    setIsRightPanelActive(false);
    setError("");
  };

  return (
    <div className="login-root">
      <div
        className={`container ${
          isRightPanelActive ? "right-panel-active" : ""
        }`}
        id="container"
      >
        {/* Sign Up Container */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignUpSubmit}>
            {/* <h1>Create Account</h1> */}
            <div className="social-container">
              <a href="#" className="social">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" className="social">
                <i className="fab fa-google-plus-g" />
              </a>
              <a href="#" className="social">
                <i className="fab fa-linkedin-in" />
              </a>
            </div>
            <span>or use your email for registration</span>
            <input
              type="text"
              placeholder="Name"
              value={signUpData.name}
              onChange={(e) =>
                setSignUpData({ ...signUpData, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={signUpData.email}
              onChange={(e) =>
                setSignUpData({ ...signUpData, email: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={signUpData.password}
              onChange={(e) =>
                setSignUpData({ ...signUpData, password: e.target.value })
              }
            />
            <button type="submit">Sign Up</button>
          </form>
        </div>

        {/* Sign In Container */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleSubmit}>
            <h1>Sign in</h1>
            <div className="social-container">
              <a href="#" className="social">
                <i className="fab fa-facebook-f" />
              </a>
              <a href="#" className="social">
                <i className="fab fa-google-plus-g" />
              </a>
              <a href="#" className="social">
                <i className="fab fa-linkedin-in" />
              </a>
            </div>
            <span>or use your account</span>

            <input
              type="email"
              placeholder="Email"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />

            {!isEmailValid() && formData.username && (
              <span style={{ color: "red", fontSize: "12px" }}>
                Please enter a valid email.
              </span>
            )}
            {!isPasswordValid() && formData.password && (
              <span style={{ color: "red", fontSize: "12px" }}>
                Password must be at least 6 characters.
              </span>
            )}

            {error && (
              <span style={{ color: "red", fontSize: "12px" }}>{error}</span>
            )}

            <a href="#">Forgot your password?</a>
            <button type="submit">Sign In</button>
          </form>
        </div>

        {/* Overlay */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Create Account!</h1>
              <p>
                To keep connected with us please login with your personal info
              </p>
              <button className="ghost" id="signIn" onClick={handleSignInClick}>
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>
                Welcome to IIIT Valp Certification Submission Portal!
              </h1>
              <p>Enter your personal details and start journey with us</p>
              <button className="ghost" id="signUp" onClick={handleSignUpClick}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
