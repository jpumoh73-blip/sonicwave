
import { Search, Bell, X } from "lucide-react";

export default function Navbar({ query = "", setQuery = () => {} }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        Discover <span>/</span> <strong>Your sound</strong>
      </div>

      <div className="top-actions">
        <label className="search-box">
          <Search size={17} />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search songs, artists, albums..."
          />

          {query && (
            <button
              type="button"
              className="icon-button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </label>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="top-avatar">S</div>
      </div>
    </header>
  );
}
