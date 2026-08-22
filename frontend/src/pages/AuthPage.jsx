import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isRegister) await api.register(form);
      const result = await api.login(form.username, form.password);
      localStorage.setItem("access_token", result.access_token);
      localStorage.setItem("username", form.username);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <Link className="brand brand-light" to="/"><span className="brand-mark">C</span> ChurnScope</Link>
        <div className="auth-copy">
          <div className="eyebrow light">AI-powered retention</div>
          <h1>Know who might leave.<br /><em>Act before they do.</em></h1>
          <p>Turn customer signals into clear, timely retention decisions with machine learning.</p>
        </div>
        <div className="signal-card">
          <div><span className="pulse-dot" /> Live model</div>
          <strong>91.4%</strong>
          <small>Prediction confidence</small>
          <div className="sparkline"><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <p className="auth-foot">Built for smarter customer relationships.</p>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <div className="mobile-brand"><span className="brand-mark">C</span> ChurnScope</div>
          <div className="eyebrow">Welcome {isRegister ? "aboard" : "back"}</div>
          <h2>{isRegister ? "Create your workspace" : "Sign in to your account"}</h2>
          <p className="muted">{isRegister ? "Start making confident retention decisions." : "Your customer intelligence is waiting."}</p>

          <form onSubmit={submit} className="auth-form">
            <label>Username<input required autoComplete="username" placeholder="e.g. alexmorgan" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
            {isRegister && <label>Email address<input required type="email" autoComplete="email" placeholder="alex@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>}
            <label>Password<input required minLength="8" type="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder="At least 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
            {error && <div className="error-message">{error}</div>}
            <button className="primary-btn" disabled={loading}>{loading ? "Please wait…" : isRegister ? "Create account" : "Sign in"}<span>→</span></button>
          </form>
          <p className="auth-switch">{isRegister ? "Already have an account?" : "New to ChurnScope?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
        </div>
      </section>
    </main>
  );
}
