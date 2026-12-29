
import SongCard from "../components/SongCard";

export default function Library({
  songs,
  onPlay,
  currentSong,
  likedSongs,
  onToggleLike,
}) {
  return (
    <main className="content simple-page">
      <span className="section-kicker">YOUR PERSONAL COLLECTION</span>

      <h1>Liked songs.</h1>

      <p className="page-intro">
        All the music you love, gathered in one place.
      </p>

      {songs.length === 0 ? (
        <p className="page-intro">
          You haven't liked any songs yet. Tap the heart on a song to add it here.
        </p>
      ) : (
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
      )}
    </main>
  );
}
