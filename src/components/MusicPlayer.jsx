import React, { useRef, useState, useEffect } from "react";
import "./MusicPlayer.css";

function MusicPlayer() {
const audioRef = useRef(null);

const [muted, setMuted] = useState(false);
const [playing, setPlaying] = useState(false);

useEffect(() => {
const audio = audioRef.current;

audio.volume = 0.4;

const handlePlay = () => setPlaying(true);
const handlePause = () => setPlaying(false);

audio.addEventListener("play", handlePlay);
audio.addEventListener("pause", handlePause);

// Attempt automatic playback
audio.play().catch(() => {
  console.log("Autoplay blocked. Waiting for user interaction.");
});

return () => {
  audio.removeEventListener("play", handlePlay);
  audio.removeEventListener("pause", handlePause);
};


}, []);

const toggleMusic = async () => {
const audio = audioRef.current;

if (playing && !muted) {
  audio.muted = true;
  setMuted(true);
} else {
  audio.muted = false;
  setMuted(false);

  if (audio.paused) {
    try {
      await audio.play();
    } catch (error) {
      console.log("Unable to play music:", error);
    }
  }
}


};

return (
<div className="music-player">
<audio      ref={audioRef}      src="/krishana_soft_flute.mp3"      loop      preload="auto"    />


  <button
    onClick={toggleMusic}
    className="music-btn"
    aria-label={
      playing && !muted ? "Mute music" : "Play music"
    }
  >
    {playing && !muted ? "🔇 Mute" : "🎵 Play Music"}
  </button>
</div>


);
}

export default MusicPlayer;
