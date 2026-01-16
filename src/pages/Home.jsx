import React from "react";
import { Link } from "react-router-dom";

/* ===== INLINE THEME ===== */
const styles = {
  page: {
    color: "#e5e7eb",
  },

  glassCard: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 24,
    boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
  },

  buttonPrimary: {
    padding: "12px 22px",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    borderRadius: 12,
    textDecoration: "none",
    fontWeight: 700,
    marginRight: 12,
  },

  buttonSecondary: {
    padding: "12px 22px",
    border: "1px solid rgba(255,255,255,0.4)",
    color: "#fff",
    borderRadius: 12,
    textDecoration: "none",
  },

  section: {
    padding: "80px 20px",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20,
    marginTop: 30,
    maxWidth: 1000,
    marginInline: "auto",
  },

  muted: {
    color: "#9ca3af",
  },
};

export default function Home() {
  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={hero}>
        <video autoPlay loop muted playsInline style={video}>
          <source src="/fitness.mp4" type="video/mp4" />
        </video>

        <div style={overlay}></div>

        <div style={heroContent}>
          <h1 style={{ fontSize: 48, marginBottom: 10 }}>
            FitTrack Pro 💪
          </h1>
          <p style={{ fontSize: 18, maxWidth: 500 }}>
            Track calories, workouts, and fitness goals — all in one place.
          </p>

          <div style={{ marginTop: 24 }}>
            <Link to="/login" style={styles.buttonPrimary}>
              Login
            </Link>
            <Link to="/register" style={styles.buttonSecondary}>
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section style={styles.section}>
        <h2>Why FitTrack Pro?</h2>
        <div style={styles.grid}>
          <Feature
            title="🔥 Calorie Tracking"
            text="Log meals and track daily calories easily."
          />
          <Feature
            title="🏋️ Workout Planner"
            text="Create and manage workout sessions like a to-do list."
          />
          <Feature
            title="📊 Progress Dashboard"
            text="View calories, workouts, and activity summary."
          />
          <Feature
            title="🧮 BMR Calculator"
            text="Know how many calories your body needs."
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.section}>
        <h2>How It Works</h2>
        <div style={styles.grid}>
          <Feature title="1️⃣ Create Account" text="Register and login securely." />
          <Feature title="2️⃣ Track Daily" text="Add meals and workouts daily." />
          <Feature title="3️⃣ Stay Fit" text="Monitor progress and improve." />
        </div>
      </section>

      {/* CTA */}
      <section style={styles.section}>
        <div style={{ ...styles.glassCard, maxWidth: 600, margin: "0 auto" }}>
          <h2>Start Your Fitness Journey Today</h2>
          <p style={styles.muted}>
            Simple. Powerful. Built for consistency.
          </p>
          <Link to="/register" style={styles.buttonPrimary}>
            Join Now 🚀
          </Link>
        </div>
      </section>
    </div>
  );
}

/* FEATURE CARD */
const Feature = ({ title, text }) => (
  <div style={styles.glassCard}>
    <h3>{title}</h3>
    <p style={styles.muted}>{text}</p>
  </div>
);

/* HERO STYLES */
const hero = {
  position: "relative",
  width: "100vw",
  height: "100vh",
  marginLeft: "calc(-50vw + 50%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const video = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  objectFit: "cover",
  zIndex: -2,
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(2, 6, 23, 0.75)",
  backdropFilter: "blur(6px)",
  zIndex: -1,
};


const heroContent = {
  position: "relative",
  zIndex: 2,
  color: "#fff",
  textAlign: "center",
  padding: "0 20px",
};
