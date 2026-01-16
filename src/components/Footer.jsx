import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* BRAND */}
        <div>
          <div style={styles.brand}>
            <div style={styles.logo}>FT</div>
            <div>
              <div style={styles.brandName}>FitTrack Pro</div>
              <div style={styles.brandSub}>
                Track • Train • Transform
              </div>
            </div>
          </div>

          <p style={styles.desc}>
            A modern fitness tracking application built with the MERN stack.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 style={styles.heading}>Quick Links</h4>
          <div style={styles.links}>
            <Link style={styles.link} to="/">
              Home
            </Link>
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
          </div>
        </div>

        {/* INFO */}
        <div>
          <h4 style={styles.heading}>Project Info</h4>
          <p style={styles.info}>Built By </p>
          <p style={styles.info}>HRISHIKES PATIL</p>
          <p style={styles.info}>JAYANTH M M</p>
          <p style={styles.info}>JEEVAN R</p>
          <p style={styles.info}>JNANESH J</p>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div style={styles.bottom}>
        © {new Date().getFullYear()} FitTrack Pro • All rights reserved
      </div>
    </footer>
  );
}

/* ===== INLINE STYLES ===== */

const styles = {
  footer: {
    marginTop: 60,
    background: "rgba(2, 6, 23, 0.7)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    color: "#e5e7eb",
  },

  container: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "40px 20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 30,
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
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
  },

  brandSub: {
    fontSize: 12,
    color: "#9ca3af",
  },

  desc: {
    color: "#9ca3af",
    fontSize: 14,
    maxWidth: 300,
  },

  heading: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 10,
  },

  links: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  link: {
    color: "#e5e7eb",
    textDecoration: "none",
    fontSize: 14,
  },

  info: {
    fontSize: 14,
    color: "#9ca3af",
    marginBottom: 6,
  },

  bottom: {
    textAlign: "center",
    padding: "14px 20px",
    fontSize: 13,
    color: "#9ca3af",
    borderTop: "1px solid rgba(255,255,255,0.1)",
  },
};
