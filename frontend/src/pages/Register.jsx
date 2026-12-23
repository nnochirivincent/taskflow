import "./Auth.css";
import { useState } from "react";
import {
  ArrowRight,
  Layers3,
  UserRound,
  Mail,
  LockKeyhole,
} from "lucide-react";

export default function Register({
  onRegister,
  onNavigate,
  error,
  loading,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationError, setValidationError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setValidationError("");

    if (password.length < 8) {
      setValidationError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setValidationError("Your passwords do not match.");
      return;
    }

    await onRegister(name.trim(), email.trim(), password);
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <button className="auth-brand" onClick={() => onNavigate("home")}>
          <span><Layers3 size={23} /></span>
          TaskFlow
        </button>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">GET STARTED</span>
          <h1>Give your ideas a place to grow.</h1>
          <p>
            Create your workspace, organise your responsibilities
            and turn your plans into meaningful progress.
          </p>
        </div>

        <span className="auth-panel-footer">
          One workspace. A clearer way forward.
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

          <span className="auth-eyebrow">CREATE YOUR WORKSPACE</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">
            Enter your details to get started with TaskFlow.
          </p>

          <form onSubmit={handleSubmit} className="auth-form">
            <label htmlFor="register-name">Full name</label>
            <div className="auth-input-wrap">
              <UserRound size={18} />
              <input
                id="register-name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                minLength={2}
                maxLength={60}
                required
              />
            </div>

            <label htmlFor="register-email">Email address</label>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="register-password">Password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="register-password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
              />
            </div>

            <label htmlFor="confirm-password">Confirm password</label>
            <div className="auth-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="confirm-password"
                type="password"
                placeholder="Enter your password again"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            {(validationError || error) && (
              <div className="auth-error">
                {validationError || error}
              </div>
            )}

            <button
              className="auth-submit-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <button onClick={() => onNavigate("login")}>
              Sign in
            </button>
          </p>

          <p className="auth-terms">
            By creating an account, you agree to use TaskFlow responsibly.
          </p>
        </div>
      </section>
    </main>
  );
}
