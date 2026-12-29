import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";

export default function MusicPlayer({ song, onNext, onPrevious }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !song) return;
    audio.src = song.audio;
    setProgress(0);
    setPlaying(false);
  }, [song]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const update = () => { setProgress(audio.currentTime || 0); setDuration(audio.duration || 0); };
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", update);
    audio.addEventListener("ended", onNext);
    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("loadedmetadata", update);
      audio.removeEventListener("ended", onNext);
    };
  }, [onNext]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !song) return;
    if (playing) { audio.pause(); setPlaying(false); }
    else { try { await audio.play(); setPlaying(true); } catch { setPlaying(false); } }
  };
  const seek = (e) => {
    const value = Number(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = value;
    setProgress(value);
  };
  const time = (value) => `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}`;

  return (
    <footer className="player">
      <audio ref={audioRef} />
      <div className="now-playing">
        {song ? <><img src={song.cover} alt="" /><div><strong>{song.title}</strong><span>{song.artist}</span></div></> : <div><strong>Choose a track</strong><span>Your soundtrack starts here</span></div>}
      </div>
      <div className="player-center">
        <div className="player-controls">
          <button aria-label="Previous track" onClick={onPrevious}><SkipBack size={18} fill="currentColor" /></button>
          <button className="main-play" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>{playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}</button>
          <button aria-label="Next track" onClick={onNext}><SkipForward size={18} fill="currentColor" /></button>
        </div>
        <div className="progress-row"><span>{time(progress)}</span><input aria-label="Track progress" type="range" min="0" max={duration || 100} value={Math.min(progress, duration || 100)} onChange={seek} /><span>{time(duration)}</span></div>
      </div>
      <div className="volume"><Volume2 size={18} /><div className="volume-line" /></div>
    </footer>
  );
}