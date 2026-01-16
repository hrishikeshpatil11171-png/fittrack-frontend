import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";

/* ===== INLINE THEME ===== */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
    color: "#e5e7eb",
  },

  card: {
    width: "100%",
    maxWidth: 420,
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 18,
    padding: 28,
    boxShadow: "0 10px 36px rgba(0,0,0,0.6)",
  },

  title: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 6,
    textAlign: "center",
  },

  subtitle: {
    color: "#9ca3af",
    marginBottom: 24,
    textAlign: "center",
  },

  input: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 12,
    padding: "12px 14px",
    color: "#e5e7eb",
    marginBottom: 14,
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    borderRadius: 12,
    fontWeight: 700,
    cursor: "pointer",
    border: "none",
    marginTop: 10,
  },

  linkText: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 14,
  },

  link: {
    color: "#facc15",
    textDecoration: "none",
    fontWeight: 600,
  },
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");
    } catch {
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back 👋</h2>
        <p style={styles.subtitle}>
          Login to your FitTrack Pro account
        </p>

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          style={styles.button}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div style={styles.linkText}>
          Don’t have an account?{" "}
          <Link to="/register" style={styles.link}>
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
