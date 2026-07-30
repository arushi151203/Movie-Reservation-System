import { useState } from "react";
import { registerUser } from "../services/authService";
import "./Auth.css";

export default function RegisterModal({
  onClose,
  switchToLogin,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser({
        name,
        email,
        password,
        role,
      });

      alert("Registration Successful! Please Sign In.");

      // Clear the form
      setName("");
      setEmail("");
      setPassword("");
      setRole("member");

      // Return to Sign In page
      switchToLogin();

    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-card">

        <h1 className="auth-title">
          Create Account
        </h1>

        <div className="auth-tabs">

          <button
            type="button"
            className="auth-tab"
            onClick={switchToLogin}
          >
            Sign In
          </button>

          <button
            type="button"
            className="auth-tab active"
          >
            Register
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <label className="auth-label">
            Full Name
          </label>

          <input
            className="auth-input"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label className="auth-label">
            Email Address
          </label>

          <input
            className="auth-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="auth-label">
            Password
          </label>

          <input
            className="auth-input"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label className="auth-label">
            Account Role
          </label>

          <div className="role-group">

            <button
              type="button"
              className={`role-btn ${
                role === "member" ? "active" : ""
              }`}
              onClick={() => setRole("member")}
            >
              Member
            </button>

            <button
              type="button"
              className={`role-btn ${
                role === "admin" ? "active" : ""
              }`}
              onClick={() => setRole("admin")}
            >
              Administrator
            </button>

          </div>

          <button
            type="submit"
            className="auth-submit"
          >
            Create Account
          </button>

        </form>

        <button
          type="button"
          className="auth-cancel"
          onClick={onClose}
        >
          Cancel
        </button>

      </div>
    </div>
  );
}