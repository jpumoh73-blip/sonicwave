import { Search, Bell } from "lucide-react";

export default function Navbar({ query, setQuery }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">Discover <span>/</span> <strong>Your sound</strong></div>
      <div className="top-actions">
        <label className="search-box"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search songs, artists..." /></label>
        <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
        <div className="top-avatar">S</div>
      </div>
    </header>
  );
}