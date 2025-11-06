import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthContext();

  const handleLogout = async () => {
    await logout();     // 👈 resets backend session + context
    navigate("/login"); // 👈 frontend redirect
  };

  return (
    <div style={{ textAlign: "center", marginTop: 80 }}>
      <h1>Welcome, {user?.username || "User"}!</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default DashboardPage;
