
import { ArrowLeft, Play, Plus, Trash2, Music2 } from "lucide-react";

export default function Playlist({
  playlist,
  allSongs,
  onPlay,
  onBack,
  onAddSong,
  onRemoveSong,
  isCustom,
}) {
  const playlistSongs = playlist.songs || allSongs.slice(0, 3);

  const availableSongs = allSongs.filter(
    (song) => !playlistSongs.some((item) => item.id === song.id)
  );

  return (
    <main className="content simple-page playlist-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={17} /> Back to Home
      </button>

      <section className="playlist-detail">
        <img
          className="playlist-detail-cover"
          src={playlist.image}
          alt={playlist.title}
        />

        <div>
          <span className="section-kicker">
            {isCustom ? "YOUR PLAYLIST" : "SONICWAVE COLLECTION"}
          </span>

          <h1>{playlist.title}</h1>
          <p className="page-intro">{playlist.subtitle}</p>
          <span className="playlist-track-count">
            {playlistSongs.length} tracks
          </span>

          {playlistSongs.length > 0 && (
            <button
              className="primary-button playlist-play-button"
              onClick={() => onPlay(playlistSongs[0])}
            >
              <Play size={16} fill="currentColor" />
              Play playlist
            </button>
          )}
        </div>
      </section>

      <section className="section-block playlist-track-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">YOUR COLLECTION</span>
            <h2>Playlist tracks</h2>
          </div>
        </div>

        {playlistSongs.length === 0 ? (
          <p className="page-intro">
            This playlist is empty. Add some songs below.
          </p>
        ) : (
          <div className="playlist-track-list">
            {playlistSongs.map((song, index) => (
              <div className="playlist-track" key={song.id}>
                <span className="track-number">{index + 1}</span>

                <img src={song.cover} alt="" />

                <div className="playlist-track-info">
                  <strong>{song.title}</strong>
                  <span>{song.artist}</span>
                </div>

                <button
                  className="track-play-button"
                  onClick={() => onPlay(song)}
                  aria-label={`Play ${song.title}`}
                >
                  <Play size={17} fill="currentColor" />
                </button>

                {isCustom && (
                  <button
                    className="track-remove-button"
                    onClick={() => onRemoveSong(song.id)}
                    aria-label={`Remove ${song.title}`}
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {isCustom && (
        <section className="section-block add-tracks-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">DISCOVER MORE</span>
              <h2>Add songs</h2>
            </div>
          </div>

          {availableSongs.length === 0 ? (
            <p className="page-intro">
              All available songs are already in this playlist.
            </p>
          ) : (
            <div className="available-songs">
              {availableSongs.map((song) => (
                <div className="available-song" key={song.id}>
                  <img src={song.cover} alt="" />

                  <div className="playlist-track-info">
                    <strong>{song.title}</strong>
                    <span>{song.artist}</span>
                  </div>

                  <button
                    className="add-song-button"
                    onClick={() => onAddSong(song)}
                    aria-label={`Add ${song.title}`}
                  >
                    <Plus size={19} />
                    Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {!isCustom && (
        <p className="playlist-note">
          <Music2 size={15} /> This is a featured SonicWave playlist.
        </p>
      )}
    </main>
  );
}
