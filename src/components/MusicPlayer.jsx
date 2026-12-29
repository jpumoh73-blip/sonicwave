
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

export default function MusicPlayer({ song, onNext, onPrevious }) {
  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    setPlaying(false);
    setProgress(0);
    setDuration(0);

    if (song) {
      audio.load();
    }
  }, [song]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio || !song) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Unable to play audio:", error);
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const handleSeek = (e) => {
    const value = Number(e.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = value;
    }

    setProgress(value);
  };

  const handleVolume = (e) => {
    setVolume(Number(e.target.value));
  };

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        src={song?.audio || undefined}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={onNext}
      />

      <div className="now-playing">
        {song ? (
          <>
            <img src={song.cover} alt={song.title} />
            <div>
              <strong>{song.title}</strong>
              <span>{song.artist}</span>
            </div>
          </>
        ) : (
          <div>
            <strong>Choose a track</strong>
            <span>Your soundtrack starts here</span>
          </div>
        )}
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button
            aria-label="Previous track"
            onClick={onPrevious}
            disabled={!song}
          >
            <SkipBack size={18} fill="currentColor" />
          </button>

          <button
            className="main-play"
            aria-label={playing ? "Pause" : "Play"}
            onClick={togglePlay}
            disabled={!song}
          >
            {playing ? (
              <Pause size={19} fill="currentColor" />
            ) : (
              <Play size={19} fill="currentColor" />
            )}
          </button>

          <button
            aria-label="Next track"
            onClick={onNext}
            disabled={!song}
          >
            <SkipForward size={18} fill="currentColor" />
          </button>
        </div>

        <div className="progress-row">
          <span>{formatTime(progress)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={Math.min(progress, duration || 0)}
            onChange={handleSeek}
            disabled={!song || !duration}
            aria-label="Track progress"
          />

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="volume">
        {volume === 0 ? (
          <VolumeX size={18} />
        ) : (
          <Volume2 size={18} />
        )}

        <input
          className="volume-slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
          aria-label="Volume"
        />
      </div>
    </footer>
  );
}
