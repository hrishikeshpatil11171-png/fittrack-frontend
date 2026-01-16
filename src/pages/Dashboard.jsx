import React, { useEffect, useState } from "react";
import API from "../api";

/* ===== INLINE THEME ===== */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    color: "#e5e7eb",
    maxWidth: 1100,
    margin: "0 auto",
  },

  header: { marginBottom: 24 },

  title: { fontSize: 32, fontWeight: 700, marginBottom: 6 },

  subtitle: { color: "#9ca3af" },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginBottom: 28,
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 20,
  },

  statTitle: { fontSize: 14, color: "#9ca3af" },

  statValue: { fontSize: 30, fontWeight: 700, color: "#facc15" },

  statUnit: { fontSize: 14, color: "#9ca3af" },

  input: {
    width: "100%",
    marginTop: 10,
    padding: "10px 12px",
    borderRadius: 12,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "#e5e7eb",
  },

  btn: {
    marginTop: 12,
    padding: "10px 18px",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    borderRadius: 12,
    fontWeight: 700,
    cursor: "pointer",
    display: "inline-block",
  },

  activityRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
  },
};

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [todayKcal, setTodayKcal] = useState(0);
  const [workouts, setWorkouts] = useState([]);

  // 🔥 NEW STATES
  const [steps, setSteps] = useState(0);
  const [burned, setBurned] = useState(0);

  // Load user + saved stats
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    setUser(u);

    setSteps(Number(localStorage.getItem("steps")) || 0);
    setBurned(Number(localStorage.getItem("burned")) || 0);
  }, []);

  const saveStats = () => {
    localStorage.setItem("steps", steps);
    localStorage.setItem("burned", burned);
    alert("Stats updated");
  };

  // Fetch kcal
  useEffect(() => {
    API.get("/kcal", {
      headers: { Authorization: localStorage.getItem("token") },
    }).then((res) => {
      if (res.data.length > 0) setTodayKcal(res.data[0].totalKcal);
    });
  }, []);

  // Fetch workouts
  useEffect(() => {
    API.get("/workout", {
      headers: { Authorization: localStorage.getItem("token") },
    }).then((res) => setWorkouts(res.data.slice(0, 5)));
  }, []);

  if (!user) return <p style={styles.page}>Loading...</p>;

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>
          Welcome back, {user.name || user.email} 👋
        </h1>
        <p style={styles.subtitle}>
          Here’s a quick overview of your fitness today
        </p>
      </div>

      {/* STATS */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <div style={styles.statTitle}>Steps Today</div>
          <div style={styles.statValue}>
            {steps} <span style={styles.statUnit}>steps</span>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.statTitle}>Calories Burned</div>
          <div style={styles.statValue}>
            {burned} <span style={styles.statUnit}>kcal</span>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.statTitle}>Calories Consumed</div>
          <div style={styles.statValue}>
            {todayKcal} <span style={styles.statUnit}>kcal</span>
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.statTitle}>Workouts</div>
          <div style={styles.statValue}>
            {workouts.length}{" "}
            <span style={styles.statUnit}>sessions</span>
          </div>
        </div>
      </div>

      {/* MANUAL INPUT */}
      <div style={styles.card}>
        <h3>Update Today’s Stats ✍️</h3>

        <input
          style={styles.input}
          type="number"
          placeholder="Steps"
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Calories Burned"
          value={burned}
          onChange={(e) => setBurned(e.target.value)}
        />

        <div style={styles.btn} onClick={saveStats}>
          Save Stats
        </div>
      </div>

      {/* ACTIVITIES */}
      <div style={styles.card}>
        <h3>Recent Activities</h3>

        {workouts.map((w) => (
          <div key={w._id} style={styles.activityRow}>
            <div>
              <strong>{w.title}</strong>
              <div style={styles.subtitle}>
                {w.duration} • {w.type}
              </div>
            </div>
            <span>{w.completed ? "✅" : "🕒"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
