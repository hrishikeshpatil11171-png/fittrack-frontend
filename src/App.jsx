import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import KcalTracker from "./pages/KcalTracker";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Workout from "./pages/workout";
import BmrCalculator from "./pages/BmrCalculator";
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Goals from './pages/Goals';
import Login from './pages/login';
import Register from './pages/register';

// 🔐 Private Route Component
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <div className="app-root">
      <Navbar />

      <main className="container">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/kcal" element={<KcalTracker />} />
          <Route path="/bmr" element={<BmrCalculator />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />


          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/goals"
            element={
              <PrivateRoute>
                <Goals />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
