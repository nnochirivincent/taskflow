import {
  ArrowRight,
  CheckCircle2,
  Layers3,
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  BarChart3,
  ShieldCheck,
  Zap,
  Menu,
  X,
} from "lucide-react";

import "./Home.css";

export default function Home({ onLogin, onRegister }) {
  return (
    <div className="home-page">
      {/* Navigation */}
      <header className="home-navbar">
        <a href="/" className="home-brand">
          <span className="home-brand-icon">
            <Layers3 size={23} />
          </span>
          <span>TaskFlow</span>
        </a>

        <nav className="home-nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <div className="home-nav-actions">
          <button className="home-login-btn" onClick={onLogin}>
            Log in
          </button>
          <button className="home-register-btn" onClick={onRegister}>
            Get started <ArrowRight size={16} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="home-hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            A smarter way to manage your work
          </div>

          <h1>
            Turn your plans into
            <span> meaningful progress.</span>
          </h1>

          <p className="hero-description">
            Bring your projects, tasks, deadlines and daily priorities
            together in one organised workspace. Less confusion.
            More progress.
          </p>

          <div className="hero-actions">
            <button className="hero-primary-btn" onClick={onRegister}>
              Get started for free <ArrowRight size={18} />
            </button>

            <button className="hero-secondary-btn" onClick={onLogin}>
              Sign in to your workspace
            </button>
          </div>

          <div className="hero-trust">
            <CheckCircle2 size={17} />
            <span>Simple organisation. Clear priorities. Real progress.</span>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="hero-preview">
          <div className="preview-window">
            <div className="preview-topbar">
              <div className="preview-dots">
                <span />
                <span />
                <span />
              </div>
              <span>TaskFlow Workspace</span>
              <div className="preview-topbar-end" />
            </div>

            <div className="preview-layout">
              <aside className="preview-sidebar">
                <div className="preview-logo">
                  <Layers3 size={18} />
                  <strong>TaskFlow</strong>
                </div>

                <div className="preview-side-active">
                  <LayoutDashboard size={15} />
                  Dashboard
                </div>

                <div className="preview-side-item">
                  <FolderKanban size={15} />
                  Projects
                </div>

                <div className="preview-side-item">
                  <CheckCircle2 size={15} />
                  Task Board
                </div>

                <div className="preview-side-item">
                  <CalendarDays size={15} />
                  Calendar
                </div>
              </aside>

              <div className="preview-main">
                <div className="preview-heading">
                  <div>
                    <span>WORKSPACE / OVERVIEW</span>
                    <h3>Dashboard</h3>
                  </div>
                  <div className="preview-avatar">U</div>
                </div>

                <div className="preview-stats">
                  <div className="preview-stat">
                    <span>Total Projects</span>
                    <strong>09</strong>
                    <small>Projects in workspace</small>
                  </div>

                  <div className="preview-stat">
                    <span>Total Tasks</span>
                    <strong>24</strong>
                    <small>Tasks to organise</small>
                  </div>

                  <div className="preview-stat">
                    <span>Completed</span>
                    <strong>16</strong>
                    <small>Tasks completed</small>
                  </div>
                </div>

                <div className="preview-project-section">
                  <div className="preview-section-heading">
                    <strong>Project overview</strong>
                    <span>View all</span>
                  </div>

                  <div className="preview-project">
                    <div className="preview-project-icon purple">
                      <FolderKanban size={17} />
                    </div>
                    <div className="preview-project-info">
                      <strong>Website Redesign</strong>
                      <span>Design and development</span>
                      <div className="preview-progress">
                        <div style={{ width: "75%" }} />
                      </div>
                    </div>
                    <span className="preview-percent">75%</span>
                  </div>

                  <div className="preview-project">
                    <div className="preview-project-icon green">
                      <BarChart3 size={17} />
                    </div>
                    <div className="preview-project-info">
                      <strong>Marketing Strategy</strong>
                      <span>Planning and execution</span>
                      <div className="preview-progress">
                        <div style={{ width: "45%" }} />
                      </div>
                    </div>
                    <span className="preview-percent">45%</span>
                  </div>
                </div>

                <div className="preview-bottom">
                  <div><Zap size={15} /> Stay focused on what matters.</div>
                  <ShieldCheck size={17} />
                </div>
              </div>
            </div>
          </div>

          <div className="preview-floating-card">
            <div className="floating-check">
              <CheckCircle2 size={19} />
            </div>
            <div>
              <strong>Progress made visible</strong>
              <span>Keep every task moving.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features" id="features">
        <div className="section-heading">
          <span>BUILT FOR PRODUCTIVITY</span>
          <h2>Everything you need to stay organised.</h2>
          <p>
            One workspace to plan your work, manage responsibilities
            and keep track of what matters.
          </p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon purple">
              <FolderKanban size={23} />
            </div>
            <h3>Project Management</h3>
            <p>
              Organise your work into projects, keep important
              information together and monitor progress.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon green">
              <CheckCircle2 size={23} />
            </div>
            <h3>Task Management</h3>
            <p>
              Create tasks, set priorities, update statuses and
              keep your responsibilities under control.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon orange">
              <CalendarDays size={23} />
            </div>
            <h3>Deadline Tracking</h3>
            <p>
              Keep an eye on due dates, upcoming deadlines and
              overdue tasks without losing track.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon blue">
              <BarChart3 size={23} />
            </div>
            <h3>Progress Overview</h3>
            <p>
              Understand your workload through project progress
              and task completion summaries.
            </p>
          </article>
        </div>
      </section>

      {/* How it works */}
      <section className="home-how" id="how-it-works">
        <div className="section-heading">
          <span>A CLEARER WAY TO WORK</span>
          <h2>From scattered tasks to structured progress.</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>01</span>
            <h3>Create your projects</h3>
            <p>Give your ideas and responsibilities a clear structure.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Organise your tasks</h3>
            <p>Break projects into manageable tasks and priorities.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Track your progress</h3>
            <p>Monitor your work and see what still needs attention.</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="home-about" id="about">
        <div>
          <span>THE TASKFLOW APPROACH</span>
          <h2>Good work starts with clarity.</h2>
        </div>
        <p>
          TaskFlow brings structure to everyday work. Whether you are
          managing personal goals, academic projects or professional
          responsibilities, it gives you a clearer way to move forward.
        </p>
      </section>

      {/* Final CTA */}
      <section className="home-cta">
        <span>YOUR WORKSPACE IS WAITING</span>
        <h2>Make room for meaningful progress.</h2>
        <p>Bring your projects and tasks together with TaskFlow.</p>
        <button onClick={onRegister}>
          Create your workspace <ArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <a href="/" className="home-brand">
          <span className="home-brand-icon">
            <Layers3 size={21} />
          </span>
          <span>TaskFlow</span>
        </a>

        <p>Plan clearly. Work confidently. Make progress.</p>

        <span>© 2026 TaskFlow. All rights reserved.</span>
      </footer>
    </div>
  );
}