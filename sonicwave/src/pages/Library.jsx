import SongCard from "../components/SongCard";
export default function Library({ songs, onPlay, currentSong }) {
  return <main className="content simple-page"><span className="section-kicker">ALL YOUR SOUND IN ONE PLACE</span><h1>Your library.</h1><p className="page-intro">Your saved discoveries and favourite rotations.</p><div className="song-grid">{songs.slice(0, 3).map((song) => <SongCard key={song.id} song={song} onPlay={onPlay} active={currentSong?.id === song.id} />)}</div></main>;
}