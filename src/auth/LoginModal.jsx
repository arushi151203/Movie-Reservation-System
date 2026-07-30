import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";
import "./Auth.css";

export default function LoginModal({
  onClose,
  switchToRegister,
}) {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const data = await loginUser({
        email,
        password,
      });

      login(data.user);

      localStorage.setItem("token", data.token);

      onClose();

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/member");
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="auth-overlay">
      <div className="auth-card">

        <h1 className="auth-title">
          Sign In
        </h1>

        <div className="auth-tabs">

          <button
            className="auth-tab active"
            type="button"
          >
            Sign In
          </button>

          <button
            className="auth-tab"
            type="button"
            onClick={switchToRegister}
          >
            Register
          </button>

        </div>

        <label className="auth-label">
          Email Address
        </label>

        <input
          className="auth-input"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <label className="auth-label">
          Password
        </label>

        <input
          className="auth-input"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <div className="demo-box">

          <div className="demo-title">
            Demo Accounts-Click To Auto Fill
          </div>

          <button
            type="button"
            className="demo-link"
            onClick={() => {
              setEmail("rocky@gmail.com");
              setPassword("123456");
            }}
          >
            Member— rocky@gmail.com
          </button>

          <button
            type="button"
            className="demo-link"
            onClick={() => {
              setEmail("rakesh@gmail.com");
              setPassword("123456");
            }}
          >
            Admin— rakesh@gmail.com
          </button>

        </div>

        <button
          className="auth-submit"
          onClick={handleLogin}
        >
          Sign In
        </button>

        <button
          className="auth-cancel"
          onClick={onClose}
        >
          Cancel
        </button>

      </div>
    </div>
  );
}