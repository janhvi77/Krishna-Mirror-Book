import React, { useRef, useState, useEffect } from "react";
import "./MusicPlayer.css";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  // Attempt autoplay when website opens
  useEffect(() => {
    const audio = audioRef.current;

    audio.play()
      .then(() => {
        setPlaying(true);
      })
      .catch(() => {
        console.log("Autoplay blocked. User interaction required.");
      });
  }, []);

  // Mute or unmute music
  const toggleMute = () => {
    const newMuted = !muted;

    setMuted(newMuted);
    audioRef.current.muted = newMuted;
  };

  return (
    <div className="music-player">

      <audio
        ref={audioRef}
        src="/bansuri.mp3"
        loop
      />

      <button
        className="music-control"
        onClick={toggleMute}
        aria-label={muted ? "Unmute music" : "Mute music"}
      >
        {muted ? "🔇 Music Off" : "🎵 Music On"}
      </button>

    </div>
  );
}

export default MusicPlayer;