import React, { useEffect, useState } from "react";
import API from "../api";

const MEALS = {
  1: "Breakfast",
  2: "Lunch",
  3: "Dinner",
  4: "Snacks",
};

/* ===== INLINE THEME ===== */
const styles = {
  page: {
    minHeight: "100vh",
    maxWidth: 720,
    margin: "40px auto",
    padding: "0 20px",
    color: "#e5e7eb",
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
    padding: 18,
    boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
    marginBottom: 20,
  },

  row: {
    display: "flex",
    gap: 10,
    alignItems: "center",
  },

  input: {
    flex: 1,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 12,
    padding: "10px 12px",
    color: "#e5e7eb",
  },

  btnPrimary: {
    padding: "10px 16px",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    borderRadius: 12,
    cursor: "pointer",
    fontWeight: 700,
  },

  btnSave: {
    display: "inline-block",
    padding: "12px 20px",
    background: "linear-gradient(135deg,#facc15,#eab308)",
    color: "#000",
    borderRadius: 14,
    cursor: "pointer",
    fontWeight: 700,
    marginBottom: 30,
  },

  link: {
    color: "#facc15",
    cursor: "pointer",
    fontWeight: 600,
  },

  mealHeader: {
    display: "flex",
    justifyContent: "space-between",
    cursor: "pointer",
    fontWeight: 700,
  },

  foodRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 10,
    fontSize: 14,
  },

  edit: {
    marginLeft: 10,
    color: "#facc15",
    cursor: "pointer",
    fontWeight: 600,
  },

  del: {
    marginLeft: 10,
    color: "#ef4444",
    cursor: "pointer",
    fontWeight: 600,
  },

  muted: {
    color: "#9ca3af",
    fontSize: 13,
  },
};

export default function KcalTracker() {
  const [mealNo, setMealNo] = useState(1);
  const [food, setFood] = useState("");
  const [kcal, setKcal] = useState("");
  const [meals, setMeals] = useState({});
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await API.get("/kcal", {
      headers: { Authorization: token },
    });
    setHistory(res.data);
  };

  const addFood = () => {
    if (!food || !kcal) return alert("Enter food & kcal");

    setMeals((prev) => ({
      ...prev,
      [mealNo]: [...(prev[mealNo] || []), { food, kcal: Number(kcal) }],
    }));

    setFood("");
    setKcal("");
  };

  const editFood = (meal, index) => {
    const item = meals[meal][index];
    const newFood = prompt("Edit food", item.food);
    const newKcal = prompt("Edit kcal", item.kcal);
    if (!newFood || !newKcal) return;

    setMeals((prev) => ({
      ...prev,
      [meal]: prev[meal].map((f, i) =>
        i === index ? { food: newFood, kcal: Number(newKcal) } : f
      ),
    }));
  };

  const deleteFood = (meal, index) => {
    setMeals((prev) => ({
      ...prev,
      [meal]: prev[meal].filter((_, i) => i !== index),
    }));
  };

  const mealTotal = (items = []) =>
    items.reduce((sum, i) => sum + i.kcal, 0);

  const dayTotal = Object.values(meals).reduce(
    (sum, m) => sum + mealTotal(m),
    0
  );

  const saveDay = async () => {
    if (dayTotal === 0) return alert("No calories added");
    const token = localStorage.getItem("token");

    await API.post(
      "/kcal/add",
      { kcal: dayTotal },
      { headers: { Authorization: token } }
    );

    setMeals({});
    setExpandedMeal(null);
    fetchHistory();
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🍽️ Kcal Tracker</h1>

      {/* ADD FOOD */}
      <div style={styles.card}>
        <h3>{MEALS[mealNo]}</h3>

        <div style={styles.row}>
          <input
            style={styles.input}
            placeholder="Food"
            value={food}
            onChange={(e) => setFood(e.target.value)}
          />
          <input
            style={styles.input}
            type="number"
            placeholder="kcal"
            value={kcal}
            onChange={(e) => setKcal(e.target.value)}
          />
          <span style={styles.btnPrimary} onClick={addFood}>
            Add
          </span>
        </div>

        <span
          style={{ ...styles.link, marginTop: 10, display: "inline-block" }}
          onClick={() => setMealNo(Math.min(mealNo + 1, 4))}
        >
          Next Meal →
        </span>
      </div>

      {/* MEALS */}
      {Object.entries(meals).map(([meal, items]) => (
        <div key={meal} style={styles.card}>
          <div
            style={styles.mealHeader}
            onClick={() =>
              setExpandedMeal(expandedMeal === meal ? null : meal)
            }
          >
            <span>
              {MEALS[meal]} — {mealTotal(items)} kcal
            </span>
            <span style={styles.link}>
              {expandedMeal === meal ? "Hide" : "Expand"}
            </span>
          </div>

          {expandedMeal === meal &&
            items.map((item, i) => (
              <div key={i} style={styles.foodRow}>
                <span>{item.food}</span>
                <span>
                  {item.kcal} kcal
                  <span style={styles.edit} onClick={() => editFood(meal, i)}>
                    Edit
                  </span>
                  <span style={styles.del} onClick={() => deleteFood(meal, i)}>
                    Delete
                  </span>
                </span>
              </div>
            ))}
        </div>
      ))}

      {/* SAVE */}
      <span style={styles.btnSave} onClick={saveDay}>
        Save Day ({dayTotal} kcal)
      </span>

      {/* HISTORY */}
      <div style={styles.card}>
        <h3>Previous Days</h3>
        {history.map((d) => (
          <div key={d._id} style={styles.muted}>
            {d.date} — <strong>{d.totalKcal} kcal</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
