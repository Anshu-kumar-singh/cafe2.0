import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Login() {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API}/api/auth/${isNew ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", data.user.name);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="login">
      <Link to="/">← Back to home</Link>
      <form onSubmit={submit}>
        <h1>{isNew ? "Create Account" : "Login"}</h1>
        {isNew && <input name="name" placeholder="Name" required />}
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" minLength="8" required />
        <button>{isNew ? "Sign up" : "Login"}</button>
        <p role="alert">{error}</p>
        <button type="button" className="switch" onClick={() => { setIsNew(!isNew); setError(""); }}>
          {isNew ? "Have an account? Login" : "New here? Create an account"}
        </button>
      </form>
    </main>
  );
}