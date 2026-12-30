
import { useCallback, useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Library from "./pages/Library";
import Playlist from "./pages/Playlist.jsx";
import { songs, playlists } from "./data/songs";
import "./css/App.css";

const readStored = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

export default function App() {
  const [active, setActive] = useState("Home");
  const [currentSong, setCurrentSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [likedSongs, setLikedSongs] = useState(() =>
  readStored("sonicwave-liked-songs")
);

const [customPlaylists, setCustomPlaylists] = useState(() =>
  readStored("sonicwave-playlists")
);
  const [activePlaylistId, setActivePlaylistId] = useState(null);
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [selectedSongIds, setSelectedSongIds] = useState([]);

  useEffect(() => {
  localStorage.setItem(
    "sonicwave-liked-songs",
    JSON.stringify(likedSongs)
  );
}, [likedSongs]);

useEffect(() => {
  localStorage.setItem(
    "sonicwave-playlists",
    JSON.stringify(customPlaylists)
  );
}, [customPlaylists]);

 const filteredSongs = useMemo(() => {
  const search = searchQuery.trim().toLowerCase();

  if (!search) return songs;

  return songs.filter((song) =>
    [song.title, song.artist, song.album]
      .some((value) =>
        value?.toLowerCase().includes(search)
      )
  );
}, [searchQuery]);

  const allPlaylists = [
  ...playlists.map((playlist, index) => ({
    ...playlist,
    id: playlist.id ?? `featured-${index}`,
  })),
  ...customPlaylists,
];
  const activePlaylist = allPlaylists.find(
    (playlist) => playlist.id === activePlaylistId
  );

  const toggleLike = (song) => {
    setLikedSongs((previous) =>
      previous.some((item) => item.id === song.id)
        ? previous.filter((item) => item.id !== song.id)
        : [...previous, song]
    );
  };

  const play = useCallback((song) => {
    setCurrentSong(song);
  }, []);

  const move = useCallback(
    (direction) => {
      if (!currentSong) {
        setCurrentSong(songs[0]);
        return;
      }

      const index = songs.findIndex(
        (song) => song.id === currentSong.id
      );

      setCurrentSong(
        songs[(index + direction + songs.length) % songs.length]
      );
    },
    [currentSong]
  );

  const next = useCallback(() => move(1), [move]);
  const previous = useCallback(() => move(-1), [move]);

  const togglePlaylistSong = (songId) => {
    setSelectedSongIds((previous) =>
      previous.includes(songId)
        ? previous.filter((id) => id !== songId)
        : [...previous, songId]
    );
  };

  const createPlaylist = (e) => {
    e.preventDefault();

    const name = playlistName.trim();
    if (!name) return;

    const selectedSongs = songs.filter((song) =>
      selectedSongIds.includes(song.id)
    );

    const newPlaylist = {
      id: Date.now(),
      title: name,
      subtitle: "Your personal playlist",
      image:
        "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&q=85",
      count: `${selectedSongs.length} tracks`,
      songs: selectedSongs,
    };

    setCustomPlaylists((previous) => [...previous, newPlaylist]);
    setPlaylistName("");
    setSelectedSongIds([]);
    setShowCreatePlaylist(false);
    setActive("Home");
  };

  const addSongToPlaylist = (song) => {
    setCustomPlaylists((previous) =>
      previous.map((playlist) =>
        playlist.id === activePlaylistId
          ? {
              ...playlist,
              songs: playlist.songs.some((item) => item.id === song.id)
                ? playlist.songs
                : [...playlist.songs, song],
              count: `${playlist.songs.some((item) => item.id === song.id)
                ? playlist.songs.length
                : playlist.songs.length + 1} tracks`,
            }
          : playlist
      )
    );
  };

  const removeSongFromPlaylist = (songId) => {
    setCustomPlaylists((previous) =>
      previous.map((playlist) =>
        playlist.id === activePlaylistId
          ? {
              ...playlist,
              songs: playlist.songs.filter((song) => song.id !== songId),
              count: `${playlist.songs.filter((song) => song.id !== songId).length} tracks`,
            }
          : playlist
      )
    );
  };

  const openPlaylist = (playlist) => {
    setActivePlaylistId(playlist.id);
    setActive("Playlist");
  };

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        onNavigate={setActive}
        onCreatePlaylist={() => setShowCreatePlaylist(true)}
      />

      <div className="main-column">
<Navbar query={searchQuery} setQuery={setSearchQuery} />
        {active === "Home" && (
          <Home
            songs={filteredSongs}
            playlists={allPlaylists}
            onPlay={play}
            currentSong={currentSong}
            likedSongs={likedSongs}
            onToggleLike={toggleLike}
            onOpenPlaylist={openPlaylist}
          />
        )}

        {active === "Explore" && (
          <Explore
            songs={filteredSongs}
            onPlay={play}
            currentSong={currentSong}
            likedSongs={likedSongs}
            onToggleLike={toggleLike}
          />
        )}

        {active === "Your Library" && (
          <Library
            songs={likedSongs}
            onPlay={play}
            currentSong={currentSong}
            likedSongs={likedSongs}
            onToggleLike={toggleLike}
          />
        )}

        {active === "Playlist" && activePlaylist && (
          <Playlist
            playlist={activePlaylist}
            allSongs={songs}
            onPlay={play}
            onBack={() => setActive("Home")}
            onAddSong={addSongToPlaylist}
            onRemoveSong={removeSongFromPlaylist}
            isCustom={customPlaylists.some(
              (item) => item.id === activePlaylistId
            )}
          />
        )}

        <MusicPlayer
          song={currentSong}
          onNext={next}
          onPrevious={previous}
        />
      </div>

      {showCreatePlaylist && (
        <div
          className="modal-overlay"
          onClick={() => setShowCreatePlaylist(false)}
        >
          <form
            className="playlist-modal"
            onSubmit={createPlaylist}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowCreatePlaylist(false)}
            >
              ×
            </button>

            <span className="section-kicker">MAKE IT YOURS</span>
            <h2>Create a playlist</h2>
            <p>Give your playlist a name and choose your tracks.</p>

            <label className="playlist-name-label">
              Playlist name
              <input
                type="text"
                placeholder="e.g. My late night mix"
                value={playlistName}
                onChange={(e) => setPlaylistName(e.target.value)}
                required
                maxLength={40}
              />
            </label>

            <div className="song-picker">
              <strong>Choose songs</strong>

              {songs.map((song) => (
                <label className="song-picker-item" key={song.id}>
                  <input
                    type="checkbox"
                    checked={selectedSongIds.includes(song.id)}
                    onChange={() => togglePlaylistSong(song.id)}
                  />
                  <img src={song.cover} alt="" />
                  <span>
                    <strong>{song.title}</strong>
                    <small>{song.artist}</small>
                  </span>
                </label>
              ))}
            </div>

            <button
              className="primary-button create-playlist-submit"
              type="submit"
              disabled={!playlistName.trim()}
            >
              Create playlist ({selectedSongIds.length} songs)
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
