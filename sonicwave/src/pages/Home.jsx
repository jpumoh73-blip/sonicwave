import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import SongCard from "../components/SongCard";

export default function Home({ songs, playlists, onPlay, currentSong }) {
  return (
    <main className="content">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14} /> YOUR SOUND. YOUR WORLD.</div><h1>Feel every<br /><span>frequency.</span></h1><p>Discover music that moves you. Your next favourite sound is just one play away.</p><button className="primary-button" onClick={() => onPlay(songs[0])}><Play size={16} fill="currentColor" /> Start listening</button></div>
        <div className="hero-art"><div className="orb orb-one" /><div className="orb orb-two" /><div className="hero-disc"><div className="disc-center"><HeadphoneMark /></div></div><span className="floating-note note-one">♫</span><span className="floating-note note-two">♪</span></div>
        <div className="hero-index">01 <span>/ 03</span></div>
      </section>
      <section className="section-block"><div className="section-heading"><div><span className="section-kicker">HANDPICKED FOR YOU</span><h2>Made for your mood</h2></div><button className="text-link">View all <ArrowUpRight size={16} /></button></div>
        <div className="playlist-grid">{playlists.map((p) => <article className="playlist-card" key={p.title} style={{ backgroundImage: `linear-gradient(90deg,rgba(12,8,22,.94),rgba(12,8,22,.2)),url(${p.image})` }}><span>{p.count}</span><h3>{p.title}</h3><p>{p.subtitle}</p><button onClick={() => onPlay(songs[0])} aria-label={`Play ${p.title}`}><Play size={16} fill="currentColor" /></button></article>)}</div>
      </section>
      <section className="section-block tracks-section"><div className="section-heading"><div><span className="section-kicker">IN THE ROTATION</span><h2>Trending tracks</h2></div><button className="text-link">Explore more <ArrowUpRight size={16} /></button></div>
        <div className="song-grid">{songs.map((song) => <SongCard key={song.id} song={song} onPlay={onPlay} active={currentSong?.id === song.id} />)}</div>
      </section>
    </main>
  );
}
function HeadphoneMark() { return <span className="headphone-mark">♫</span>; }