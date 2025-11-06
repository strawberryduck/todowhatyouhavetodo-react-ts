import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import type { LoginRequest } from "../types/Auth";
import { useAuthContext } from "../context/AuthContext";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { refresh } = useAuthContext();
  const [form, setForm] = useState<LoginRequest>({ username: "", password: "" });
  const [error, setError] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const params = new URLSearchParams();
  params.append("username", form.username);
  params.append("password", form.password);

  try {
    await api.post("/login", params, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    await refresh();       // 👈 update AuthContext immediately
    navigate("/dashboard");
  } catch {
    setError("Invalid username or password");
  }
};

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { maxWidth: 400, margin: "80px auto", textAlign: "center" },
  form: { display: "flex", flexDirection: "column", gap: 10 },
};

export default LoginPage;
