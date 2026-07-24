import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { createNewSession } from "../utils/session";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const history = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault(); //default

    // Perform login logic here (e.g., API call)

    try {
      await axios
        .post(`${import.meta.env.VITE_API_URL}/login`, {
          email,
          password,
        })
        .then((res) => {
          console.log(res.data);
          if (res.data == "emptyfields") {
            alert("Please fill all fields");
          } else if (res.data == "invalidemail") {
            alert("Please enter a valid email");
          } else if (res.data == "wrongpassword") {
            alert("Wrong Password");
          } else if (res.data.status === "exist") {
            localStorage.setItem("username", res.data.username);
            localStorage.setItem("email", res.data.email);
            localStorage.setItem("token", res.data.token);

            // Create a fresh chat session for every successful login
            createNewSession();

            history("/chat", {
              state: {
                username: res.data.username,
                email: res.data.email,
              },
            });
          } else if (res.data == "notexist") {
            alert("User not registered");
          }
        })
        .catch((e) => {
          alert("wrong details");
          console.log(e);
        });
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className="login-page">
      <header className="login-header">
        <div className="login-header-brand">
          <span className="login-logo-emoji" aria-hidden="true">
            ✦
          </span>
          <span className="login-header-title">AI Assistant</span>
        </div>
        <div className="login-theme-toggle" aria-hidden="true">
          {/* <button
            type="button"
            className="login-theme-option login-theme-option--active"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Dark
          </button>
          <button type="button" className="login-theme-option">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Light
          </button> */}
        </div>
      </header>

      <main className="login-main">
        <section className="login-hero">
          <div className="login-hero-content">
            <div className="login-hero-brand">
              <span
                className="login-logo-emoji login-logo-emoji--hero"
                aria-hidden="true"
              >
                {/* ✦ */}
              </span>
              {/* <span className="login-hero-product">AI Assistant</span> */}
            </div>

            <h1 className="login-hero-heading">
              Think faster,
              <br />
              build <span className="login-accent">smarter.</span>
            </h1>

            <p className="login-hero-description">
              <span>
                Your intelligent workspace for chat, coding, research,
              </span>
              <span>automation, and problem solving.</span>
            </p>

            <ul className="login-feature-list">
              <li className="login-feature-item">
                <span className="login-feature-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="login-feature-text">
                  <h3 className="login-feature-title">Smart Conversations</h3>
                  <p className="login-feature-desc">
                    Persistent context and memory
                  </p>
                </div>
              </li>
              <li className="login-feature-item">
                <span className="login-feature-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="login-feature-text">
                  <h3 className="login-feature-title">Lightning Fast</h3>
                  <p className="login-feature-desc">Get answers in seconds</p>
                </div>
              </li>
              <li className="login-feature-item">
                <span className="login-feature-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="login-feature-text">
                  <h3 className="login-feature-title">Secure &amp; Private</h3>
                  <p className="login-feature-desc">
                    Your data stays protected
                  </p>
                </div>
              </li>
              <li className="login-feature-item">
                <span className="login-feature-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="login-feature-text">
                  <h3 className="login-feature-title">
                    Built for Productivity
                  </h3>
                  <p className="login-feature-desc">Tools that help you ship</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="login-illustration" aria-hidden="true">
            <div className="login-illustration-grid" />
            <div className="login-cube login-cube--1">
              <div className="login-cube-face login-cube-face--top" />
              <div className="login-cube-face login-cube-face--front" />
              <div className="login-cube-face login-cube-face--right" />
            </div>
            <div className="login-cube login-cube--2">
              <div className="login-cube-face login-cube-face--top" />
              <div className="login-cube-face login-cube-face--front" />
              <div className="login-cube-face login-cube-face--right" />
            </div>
            <div className="login-cube login-cube--3">
              <div className="login-cube-face login-cube-face--top" />
              <div className="login-cube-face login-cube-face--front" />
              <div className="login-cube-face login-cube-face--right" />
            </div>
          </div>
        </section>

        <div className="login-card-wrapper">
          <div className="login-card">
            <div className="login-card-header">
              <h2 className="login-card-title">Welcome Back</h2>
              <p className="login-card-subtitle">
                Login to continue your conversations.
              </p>
            </div>

            <form action="POST" className="login-form">
              <div className="login-field">
                <label className="login-label" htmlFor="login-email">
                  Email
                </label>
                <div className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="2"
                        y="4"
                        width="20"
                        height="16"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      />
                      <path
                        d="M22 6l-10 7L2 6"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    className="login-input"
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="login-field">
                <label className="login-label" htmlFor="login-password">
                  Password
                </label>
                <div className="login-input-wrap">
                  <span className="login-input-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="3"
                        y="11"
                        width="18"
                        height="11"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.75"
                      />
                      <path
                        d="M7 11V7a5 5 0 0 1 10 0v4"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    className="login-input login-input--password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                        <path
                          d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                        <path
                          d="M1 1l22 22"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                        <path
                          d="M14.12 14.12a3 3 0 1 1-4.24-4.24"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="1.75"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="login-form-row">
                <label className="login-checkbox-label">
                  <input type="checkbox" className="login-checkbox" />
                  <span>Remember me</span>
                </label>
                <a
                  href="#"
                  className="login-forgot-link"
                  onClick={(e) => e.preventDefault()}
                >
                  Forgot password?
                </a>
              </div>

              <input
                type="submit"
                className="login-submit"
                value="Login"
                onClick={handleSubmit}
              />

              <div className="login-divider">
                <span className="login-divider-line" />
                <span className="login-divider-text">or</span>
                <span className="login-divider-line" />
              </div>

              <p className="login-register-text">
                Don&apos;t have an account? <Link to="/register">Register</Link>
              </p>
            </form>
          </div>
        </div>
      </main>

      <footer className="login-footer">
        <span className="login-footer-copy">&copy; 2026 AI Assistant</span>
        {/* <div className="login-footer-links">
          <a
            href="#"
            className="login-footer-link"
            onClick={(e) => e.preventDefault()}
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="login-footer-link"
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
        </div> */}
      </footer>
    </div>
  );
};

export default Login;
