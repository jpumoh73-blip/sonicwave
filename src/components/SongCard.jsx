
import { Play, Heart } from "lucide-react";

export default function SongCard({
  song,
  onPlay,
  active,
  liked,
  onToggleLike,
}) {
  return (
    <article className={`song-card ${active ? "playing" : ""}`}>
      <button
        className="cover-button"
        onClick={() => onPlay(song)}
        aria-label={`Play ${song.title}`}
      >
        <img src={song.cover} alt={song.title} />
        <span className="cover-play">
          <Play size={20} fill="currentColor" />
        </span>
      </button>

      <div className="song-meta">
        <strong>{song.title}</strong>
        <span>{song.artist}</span>
      </div>

      <button
        className="heart-button"
        onClick={() => onToggleLike(song)}
        aria-label={liked ? "Unlike song" : "Like song"}
      >
        <Heart
          size={17}
          fill={liked ? "#b477f0" : "none"}
          color={liked ? "#b477f0" : "currentColor"}
        />
      </button>
    </article>
  );
}
