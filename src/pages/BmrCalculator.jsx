import React, { useState } from "react";

/* ===== INLINE THEME ===== */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    color: "#e5e7eb",
  },

  card: {
    maxWidth: 500,
    margin: "0 auto",
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: 16,
    padding: 24,
    boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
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

  label: {
    fontSize: 14,
    marginBottom: 6,
    display: "block",
    color: "#e5e7eb",
  },

  input: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 12,
    padding: "10px 12px",
    color: "#e5e7eb",
    marginBottom: 16,
  },

  buttonPrimary: {
    display: "block",
    width: "100%",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    padding: "12px",
    borderRadius: 12,
    fontWeight: 700,
    cursor: "pointer",
    textAlign: "center",
    marginTop: 10,
  },

  resultBox: {
    marginTop: 20,
    padding: 16,
    background: "rgba(250,204,21,0.15)",
    borderRadius: 12,
    textAlign: "center",
    border: "1px solid rgba(250,204,21,0.3)",
  },

  resultValue: {
    fontSize: 26,
    fontWeight: 700,
    color: "#facc15",
  },

  muted: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 6,
  },
};

export default function BmrCalculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmr, setBmr] = useState(null);

  const calculateBmr = () => {
    if (!age || !height || !weight) {
      alert("Please fill all fields");
      return;
    }

    let result = 0;

    if (gender === "male") {
      result = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      result = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    setBmr(Math.round(result));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>BMR Calculator 🔥</h2>
        <p style={styles.subtitle}>
          Estimate how many calories your body needs at rest
        </p>

        <label style={styles.label}>Gender</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={styles.input}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <label style={styles.label}>Age</label>
        <input
          type="number"
          placeholder="Age (years)"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Height</label>
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>Weight</label>
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttonPrimary} onClick={calculateBmr}>
          Calculate BMR
        </div>

        {bmr && (
          <div style={styles.resultBox}>
            <div>Your BMR</div>
            <div style={styles.resultValue}>{bmr} kcal/day</div>
            <div style={styles.muted}>
              Calories your body burns at complete rest
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
