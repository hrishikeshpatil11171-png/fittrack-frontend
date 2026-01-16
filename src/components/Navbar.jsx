import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header style={styles.navbar}>
      {/* BRAND */}
      <div style={styles.brand} onClick={() => navigate("/")}>
        <div style={styles.logo}>FT</div>
        <div>
          <div style={styles.brandName}>FitTrack Pro</div>
          <div style={styles.brandSub}>Track • Train • Transform</div>
        </div>
      </div>

      {/* LINKS */}
      <nav style={styles.nav}>
        <Link style={styles.link} to="/">
          Home
        </Link>

        {isLoggedIn && (
          <>
            <Link style={styles.link} to="/dashboard">
              Dashboard
            </Link>
            <Link style={styles.link} to="/workout">
              Workout
            </Link>
            <Link style={styles.link} to="/kcal">
              Calories
            </Link>
            <Link style={styles.link} to="/bmr">
              BMR
            </Link>

            <div style={styles.userBox}>
              <span style={styles.userName}>
                {user.name || user.email}
              </span>
              <span style={styles.logout} onClick={handleLogout}>
                Logout
              </span>
            </div>
          </>
        )}

        {!isLoggedIn && (
          <>
            <Link style={styles.link} to="/login">
              Login
            </Link>
            <Link style={styles.primaryBtn} to="/register">
              Get Started
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

/* ===== INLINE STYLES ===== */

const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 24px",
    background: "rgba(2, 6, 23, 0.65)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },

  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
  },

  brandName: {
    fontWeight: 700,
    color: "#e5e7eb",
  },

  brandSub: {
    fontSize: 12,
    color: "#9ca3af",
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: 18,
  },

  link: {
    color: "#e5e7eb",
    textDecoration: "none",
    fontWeight: 500,
  },

  primaryBtn: {
    padding: "8px 14px",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    borderRadius: 10,
    textDecoration: "none",
    fontWeight: 700,
  },

  userBox: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginLeft: 10,
  },

  userName: {
    fontSize: 14,
    color: "#9ca3af",
  },

  logout: {
    color: "#ef4444",
    cursor: "pointer",
    fontWeight: 600,
  },
};
