import "./Auth.css";
import { useState } from "react";
import { ArrowRight, Layers3, LockKeyhole, Mail } from "lucide-react";

export default function Login({ onLogin, onNavigate, error, loading }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    await onLogin(email.trim(), password);
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <button className="auth-brand" onClick={() => onNavigate("home")}>
          <span><Layers3 size={23} /></span>
          TaskFlow
        </button>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>Make progress on what matters.</h1>
          <p>
            Your projects, tasks and priorities are waiting.
            Sign in and pick up where you left off.
          </p>
        </div>

        <span className="auth-panel-footer">
          Plan clearly. Work confidently. Make progress.
        </span>
      </section>

      <section className="auth-form-panel">
        <button className="auth-back-link" onClick={() => onNavigate("home")}>
          ← Back to home
        </button>

        <div className="auth-form-container">
          <div className="auth-mobile-logo">
            <Layers3 size={23} />
            TaskFlow
          </div>

          <span className="auth-eyebrow">YOUR WORKSPACE</span>
          <h2>Welcome back</h2>
          <p className="auth-subtitle">
            Enter your account details to continue.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <label htmlFor="login-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button
              className="auth-submit-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <button onClick={() => onNavigate("register")}>
              Create an account
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
