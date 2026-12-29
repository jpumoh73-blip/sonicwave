
import {
  Headphones,
  Home,
  Compass,
  Library,
  Heart,
  Plus,
  Settings,
} from "lucide-react";

const nav = [
  { label: "Home", icon: Home },
  { label: "Explore", icon: Compass },
  { label: "Your Library", icon: Library },
];

export default function Sidebar({
  active,
  onNavigate,
  onCreatePlaylist,
}) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">
          <Headphones size={21} />
        </span>
        <span>
          Sonic<span>Wave</span>
        </span>
      </div>

      <p className="nav-caption">MENU</p>

      <nav className="side-nav">
        {nav.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`nav-link ${active === label ? "active" : ""}`}
            onClick={() => onNavigate(label)}
          >
            <Icon size={19} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <p className="nav-caption collection-label">
        YOUR COLLECTION
      </p>

      <button className="nav-link">
        <Heart size={19} />
        <span>Liked Songs</span>
      </button>

      <button className="nav-link" onClick={onCreatePlaylist}>
        <Plus size={19} />
        <span>Create Playlist</span>
      </button>

      <div className="sidebar-bottom">
        <button className="nav-link">
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="profile">
          <div className="avatar">S</div>
          <div>
            <strong>Sound Seeker</strong>
            <small>Free account</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
