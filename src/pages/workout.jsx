import React, { useEffect, useState } from "react";
import API from "../api";

/* ===== INLINE THEME ===== */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    color: "#e5e7eb",
    maxWidth: 700,
    margin: "0 auto",
  },

  title: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 20,
  },

  card: {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
    marginBottom: 20,
  },

  input: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 12,
    padding: "10px 12px",
    color: "#e5e7eb",
    marginBottom: 12,
  },

  buttonPrimary: {
    display: "inline-block",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    padding: "10px 18px",
    borderRadius: 12,
    fontWeight: 700,
    cursor: "pointer",
    marginTop: 10,
  },

  workoutRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  workoutTitle: {
    fontWeight: 700,
  },

  workoutMeta: {
    fontSize: 13,
    color: "#9ca3af",
  },

  action: {
    cursor: "pointer",
    fontWeight: 600,
    marginRight: 12,
    color: "#facc15",
  },

  danger: {
    cursor: "pointer",
    fontWeight: 600,
    color: "#ef4444",
  },

  empty: {
    color: "#9ca3af",
  },
};

export default function Workout() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [type, setType] = useState("");
  const [workouts, setWorkouts] = useState([]);

  const token = localStorage.getItem("token");

  const fetchWorkouts = async () => {
    if (!token) return;

    const res = await API.get("/workout", {
      headers: { Authorization: token },
    });
    setWorkouts(res.data);
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const addWorkout = async () => {
    if (!title) {
      alert("Enter workout name");
      return;
    }

    try {
      await API.post(
        "/workout",
        { title, duration, type },
        { headers: { Authorization: token } }
      );

      setTitle("");
      setDuration("");
      setType("");
      fetchWorkouts();
    } catch {
      alert("Failed to add workout");
    }
  };

  const toggleComplete = async (w) => {
    await API.put(
      `/workout/${w._id}`,
      { completed: !w.completed },
      { headers: { Authorization: token } }
    );
    fetchWorkouts();
  };

  const deleteWorkout = async (id) => {
    await API.delete(`/workout/${id}`, {
      headers: { Authorization: token },
    });
    fetchWorkouts();
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Workout Sessions 🏋️‍♂️</h2>

      {/* ADD WORKOUT */}
      <div style={styles.card}>
        <input
          style={styles.input}
          placeholder="Workout name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Duration (30 min)"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="Type (Cardio / Strength)"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />

        <div style={styles.buttonPrimary} onClick={addWorkout}>
          Add Workout
        </div>
      </div>

      {/* WORKOUT LIST */}
      {workouts.length === 0 && (
        <p style={styles.empty}>No workouts added</p>
      )}

      {workouts.map((w) => (
        <div key={w._id} style={styles.card}>
          <div style={styles.workoutRow}>
            <div>
              <div style={styles.workoutTitle}>{w.title}</div>
              <div style={styles.workoutMeta}>
                {w.duration} • {w.type}
              </div>
            </div>

            <div>
              <span
                style={styles.action}
                onClick={() => toggleComplete(w)}
              >
                {w.completed ? "Completed" : "Mark Done"}
              </span>

              <span
                style={styles.danger}
                onClick={() => deleteWorkout(w._id)}
              >
                Delete
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
