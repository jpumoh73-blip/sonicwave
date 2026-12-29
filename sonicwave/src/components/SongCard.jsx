import { Play, Heart } from "lucide-react";

export default function SongCard({ song, onPlay, active }) {
  return (
    <article className={`song-card ${active ? "playing" : ""}`}>
      <button className="cover-button" onClick={() => onPlay(song)} aria-label={`Play ${song.title}`}>
        <img src={song.cover} alt="" /><span className="cover-play"><Play size={20} fill="currentColor" /></span>
      </button>
      <div className="song-meta"><strong>{song.title}</strong><span>{song.artist}</span></div>
      <button className="heart-button" aria-label="Like song"><Heart size={17} /></button>
    </article>
  );
}