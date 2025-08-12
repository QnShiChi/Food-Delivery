import React, { useState, useContext } from "react";
import "../LoginPopup/LoginPopup.css";
import Overlay from "../Overlay/Overlay";
import axios from "axios";
import StoreContext from "../../Context/StoreContext";

const LoginPopup = ({ setShowLogin }) => {
  const { setToken } = useContext(StoreContext);

  const [currentState, setCurrentState] = useState("Login");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const handleClose = () => {
    setShowLogin(false);
  };

  const onLogin = async (e) => {
    e.preventDefault();

    let newUrl = `${import.meta.env.VITE_BACKEND_URL}`;

    if (currentState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    const response = await axios.post(newUrl, data);

    if (response.data.success) {
      console.log(response);
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      handleClose();
    } else {
      alert(response.data.message);
    }
  };

  return (
    <>
      <Overlay handleClose={handleClose} />
      <div className="login-container">
        <div className="login-card">
          <h1 className="login-title">{currentState}</h1>

          <form onSubmit={onLogin}>
            {/* Name */}
            {currentState === "Login" ? (
              <></>
            ) : (
              <div className="input-group">
                <label htmlFor="username">Username</label>
                <div className="input-field">
                  <span className="input-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <input
                    type="text"
                    id="username"
                    name="name"
                    placeholder="Type your username"
                    value={data.name}
                    onChange={onChangeHandler}
                    required
                  />
                </div>
              </div>
            )}
            {/* Email */}
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <div className="input-field">
                <span className="input-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Type your email"
                  value={data.email}
                  onChange={onChangeHandler}
                  required
                />
              </div>
            </div>
            {/* Password */}
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-field">
                <span className="input-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="3"
                      y="11"
                      width="18"
                      height="11"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Type your password"
                  value={data.password}
                  onChange={onChangeHandler}
                  required
                />
              </div>
              <div className="forgot-password">
                <a href="#">Forgot password?</a>
              </div>
            </div>

            {currentState === "Login" ? (
              <p className="login__text">
                Create a new account{" "}
                <span
                  className="login__switch"
                  onClick={() => setCurrentState("Sign up")}
                >
                  Click here
                </span>
              </p>
            ) : (
              <p className="login__text">
                Already have an account?{" "}
                <span
                  className="login__switch"
                  onClick={() => setCurrentState("Login")}
                >
                  Login here
                </span>
              </p>
            )}

            <button type="submit" className="login-button">
              {currentState === "Sign up" ? "Create account" : "Login"}
            </button>
          </form>

          <div className="social-login">
            <p>Or Sign Up Using</p>
            <div className="social-icons">
              <a href="#" className="social-icon facebook">
                <span>f</span>
              </a>
              <a href="#" className="social-icon twitter">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" className="social-icon google">
                <span>G</span>
              </a>
            </div>
          </div>

          <div className="signup-section">
            <p>Or Sign Up Using</p>
            <button href="#" className="signup-link">
              {currentState}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPopup;
