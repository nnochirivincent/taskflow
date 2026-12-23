import { Menu, Search } from "lucide-react";

export default function Topbar({
  page,
  search,
  setSearch,
  setMobileMenu,
}) {
  return (
    <header className="topbar">
      <button
        className="menu-button"
        onClick={() => setMobileMenu(true)}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <div className="breadcrumb">
        Workspace <span>/</span> <strong>{page}</strong>
      </div>

      <div className="search">
        <Search size={18} />

        <input
          placeholder="Search projects or tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </header>
  );
}