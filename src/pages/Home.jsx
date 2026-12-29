
import { ArrowUpRight, Play, Sparkles, FolderOpen } from "lucide-react";
import SongCard from "../components/SongCard";

export default function Home({
  songs,
  playlists,
  onPlay,
  currentSong,
  likedSongs,
  onToggleLike,
  onOpenPlaylist,
}) {
  return (
    <main className="content">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> YOUR SOUND. YOUR WORLD.
          </div>

          <h1>
            Feel every
            <br />
            <span>frequency.</span>
          </h1>

          <p>
            Discover music that moves you. Your next favourite sound
            is just one play away.
          </p>

          <button
            className="primary-button"
            onClick={() => songs[0] && onPlay(songs[0])}
          >
            <Play size={16} fill="currentColor" />
            Start listening
          </button>
        </div>

        <div className="hero-art">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="hero-disc">
            <div className="disc-center">
              <span className="headphone-mark">♫</span>
            </div>
          </div>
          <span className="floating-note note-one">♫</span>
          <span className="floating-note note-two">♪</span>
        </div>

        <div className="hero-index">
          01 <span>/ 03</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="section-kicker">HANDPICKED FOR YOU</span>
            <h2>Made for your mood</h2>
          </div>
        </div>

        <div className="playlist-grid">
          {playlists.map((playlist) => (
            <article
              className="playlist-card"
              key={playlist.id || playlist.title}
              style={{
                backgroundImage: `linear-gradient(90deg,rgba(12,8,22,.94),rgba(12,8,22,.2)),url(${playlist.image})`,
              }}
            >
              <span>
                {playlist.songs
                  ? `${playlist.songs.length} tracks`
                  : playlist.count}
              </span>

              <h3>{playlist.title}</h3>
              <p>{playlist.subtitle}</p>

              <button
                onClick={() => onOpenPlaylist(playlist)}
                aria-label={`Open ${playlist.title}`}
                title="Open playlist"
              >
                <FolderOpen size={16} />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block tracks-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">IN THE ROTATION</span>
            <h2>Trending tracks</h2>
          </div>

          <span className="text-link">
            Explore more <ArrowUpRight size={16} />
          </span>
        </div>

        <div className="song-grid">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              active={currentSong?.id === song.id}
              liked={likedSongs.some((item) => item.id === song.id)}
              onToggleLike={onToggleLike}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
