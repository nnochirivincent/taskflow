
import {
  Layers3,
  Users,
  X,
  LogOut,
} from "lucide-react";

export default function Sidebar({
  nav,
  page,
  mobileMenu,
  goTo,
  setMobileMenu,
  user,
  onLogout,
}) {
  const displayName = user?.name || "Workspace User";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-icon">
          <Layers3 size={24} />
        </div>

        <span>TaskFlow</span>

        <button
          className="mobile-close"
          onClick={() => setMobileMenu(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="workspace">
        <div className="workspace-icon">
          <Users size={18} />
        </div>

        <div>
          <strong>My Workspace</strong>
          <small>Personal workspace</small>
        </div>
      </div>

      <div className="nav-label">WORKSPACE</div>

      <nav>
        {nav.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`nav-item ${
              page === label ? "selected" : ""
            }`}
            onClick={() => goTo(label)}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="avatar">
          {initial}
        </div>

        <div className="sidebar-user-info">
          <strong>{displayName}</strong>
          <small>{user?.email || "Account"}</small>
        </div>

        <button
          className="sidebar-logout"
          onClick={onLogout}
          title="Log out"
          aria-label="Log out"
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}
