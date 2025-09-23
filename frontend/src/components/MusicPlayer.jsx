import React, { useState, useRef, useEffect } from "react";
import YouTube from "react-youtube";

// 🎵 Expanded famous tracks per emotion (15-20 each)
const playlists = {
  happy: [
    { id: 1, title: "Happy – Pharrell Williams", artist: "Pharrell Williams", videoId: "ZbZSe6N_BXs" },
    { id: 2, title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", videoId: "OPf0YbXqDm0" },
    { id: 3, title: "Shape of You", artist: "Ed Sheeran", videoId: "JGwWNGJdvx8" },
    { id: 4, title: "Can’t Stop the Feeling!", artist: "Justin Timberlake", videoId: "ru0K8uYEZWw" },
    { id: 5, title: "Gallan Goodiyaan", artist: "Dil Dhadakne Do", videoId: "qz3r8qxlnPI" },
    { id: 6, title: "Bom Diggy Diggy", artist: "Zack Knight & Jasmin Walia", videoId: "rMRK67hJu2U" },
    { id: 7, title: "Sunflower", artist: "Post Malone & Swae Lee", videoId: "ApXoWvfEYVU" },
    { id: 8, title: "Best Day of My Life", artist: "American Authors", videoId: "Y66j_BUCBMY" },
    { id: 9, title: "Sugar", artist: "Maroon 5", videoId: "09R8_2nJtjg" },
    { id: 10, title: "Watermelon Sugar", artist: "Harry Styles", videoId: "E07s5ZYygMg" },
    { id: 11, title: "Nashe Si Chadh Gayi", artist: "Befikre", videoId: "l42T_vV7D_o" },
    { id: 12, title: "I Gotta Feeling", artist: "Black Eyed Peas", videoId: "uSD4vsh1zDA" },
    { id: 13, title: "Raise Your Glass", artist: "P!nk", videoId: "dvgZkm1xWPE" },
    { id: 14, title: "Galti Se Mistake", artist: "Jagga Jasoos", videoId: "F5LTQOJYG_w" },
    { id: 15, title: "Saturday Saturday", artist: "Benny Dayal / Indeep Bakshi", videoId: "s6C4ZFlWryE" },
    { id: 16, title: "Cheap Thrills", artist: "Sia", videoId: "nYh-n7EOtma" },
    { id: 17, title: "Lean On", artist: "Major Lazer & DJ Snake", videoId: "YqeW9_5kURI" },
    { id: 18, title: "You’re Beautiful", artist: "James Blunt", videoId: "oofSnsGkops" },
    { id: 19, title: "Happiness (Live)", artist: "Needtobreathe", videoId: "UwB7KEwq4YY" },
    { id: 20, title: "Girls Like You", artist: "Maroon 5 ft. Cardi B", videoId: "aJOTlE1K90k" },
  ],
  sad: [
    { id: 21, title: "Someone Like You", artist: "Adele", videoId: "hLQl3WQQoQ0" },
    { id: 22, title: "Channa Mereya", artist: "Ae Dil Hai Mushkil", videoId: "bzSTpdcs-EI" },
    { id: 23, title: "Let Her Go", artist: "Passenger", videoId: "RBumgq5yVrA" },
    { id: 24, title: "Stay With Me", artist: "Sam Smith", videoId: "pB-5XG-DbAA" },
    { id: 25, title: "Fix You", artist: "Coldplay", videoId: "k4V3Mo61fJM" },
    { id: 26, title: "All of Me", artist: "John Legend", videoId: "450p7goxZqg" },
    { id: 27, title: "Tujhe Kitna Chahne Lage", artist: "Kabir Singh", videoId: "nIjVuRTm-dc" },
    { id: 28, title: "Say You Won’t Let Go", artist: "James Arthur", videoId: "0yW7w8F2TVA" },
    { id: 29, title: "Kaise Hua", artist: "Kabir Singh", videoId: "6Uj1fS3XD8I" },
    { id: 30, title: "Photograph", artist: "Ed Sheeran", videoId: "nSDgHBxUbVQ" },
    { id: 31, title: "Hurt", artist: "Johnny Cash", videoId: "8AHCfZTRGiI" },
    { id: 32, title: "Tere Bina", artist: "Guru", videoId: "2Ttkxgjf-Q0" },
    { id: 33, title: "Kabira (Encore)", artist: "Yeh Jawaani Hai Deewani", videoId: "v4y7VgDJjlc" },
    { id: 34, title: "Skinny Love", artist: "Birdy", videoId: "cowNfaGT27c" },
    { id: 35, title: "When I Was Your Man", artist: "Bruno Mars", videoId: "ekzHIouo8Q4" },
    { id: 36, title: "Jeene Bhi De", artist: "Dilwale", videoId: "PO2T8KIcG-8" },
    { id: 37, title: "Tu Hi Re", artist: "Bombay", videoId: "GtViN9vGBeA" },
    { id: 38, title: "Say Something", artist: "A Great Big World & Christina Aguilera", videoId: "WZqY3kD1r3c" },
    { id: 39, title: "Kabhi Kabhi Aditi", artist: "Jaane Tu Ya Jaane Na", videoId: "5cj0lLjcoR4" },
    { id: 40, title: "The Scientist", artist: "Coldplay", videoId: "RB-RcX5DS5A" },
  ],
  angry: [
    { id: 41, title: "Believer", artist: "Imagine Dragons", videoId: "7wtfhZwyrcc" },
    { id: 42, title: "Lose Yourself", artist: "Eminem", videoId: "_Yhyp-_hX2s" },
    { id: 43, title: "Numb", artist: "Linkin Park", videoId: "kXYiU_JCYtU" },
    { id: 44, title: "Apna Time Aayega", artist: "Gully Boy", videoId: "u2uC5hY1XUk" },
    { id: 45, title: "Break Stuff", artist: "Limp Bizkit", videoId: "ZpUYjpKg9KY" },
    { id: 46, title: "Kahaan Hoon Main", artist: "Rock On!!", videoId: "CEJmbMHylHs" },
    { id: 47, title: "Animals", artist: "Martin Garrix", videoId: "U6dx1kZ4keo" },
    { id: 48, title: "Toxicity", artist: "System Of A Down", videoId: "iywaP8i5NXY" },
    { id: 49, title: "Goliyaan", artist: "Diljit Dosanjh", videoId: "1uGuQM8QazI" },
    { id: 50, title: "Break My Heart", artist: "Dua Lipa", videoId: "Nj2U6rhnucI" },
    { id: 51, title: "Thunderstruck", artist: "AC/DC", videoId: "v2AC41dglnM" },
    { id: 52, title: "Beast Mode", artist: "Bangalore Days OST", videoId: "WZaP6YOtNBg" },
    { id: 53, title: "Bande Hain Hum Uske", artist: "Dhoom 3", videoId: "LerAjYxCwxE" },
    { id: 54, title: "Ye Dosti", artist: "Sholay", videoId: "SrqOu55lrYU" },
    { id: 55, title: "Break Out", artist: "Swing Out Sister", videoId: "4nyraNLACDD" },
  ],
  surprise: [
    { id: 61, title: "Viva La Vida", artist: "Coldplay", videoId: "dvgZkm1xWPE" },
    { id: 62, title: "Firework", artist: "Katy Perry", videoId: "QGJuMBdaqIw" },
    { id: 63, title: "Despacito", artist: "Luis Fonsi ft. Daddy Yankee", videoId: "kJQP7kiw5Fk" },
    { id: 64, title: "Taki Taki", artist: "DJ Snake ft. Selena Gomez", videoId: "ixkoVcwK2ns" },
    { id: 65, title: "Bad Guy", artist: "Billie Eilish", videoId: "DyDfgMOUjCI" },
    { id: 66, title: "Lean On", artist: "Major Lazer & DJ Snake", videoId: "YqeW9_5kURI" },
    { id: 67, title: "Wake Me Up", artist: "Avicii", videoId: "d0273Fe9miw" },
    { id: 68, title: "Sorry", artist: "Justin Bieber", videoId: "fRh_vgS2dFE" },
    { id: 69, title: "Kala Chashma", artist: "Badshah / Neha Kakkar", videoId: "U9BwWKXjVaI" },
    { id: 70, title: "Tum Hi Ho (Remix)", artist: "Aashiqui 2", videoId: "yFC85NnYVSc" },
  ],
  neutral: [
    { id: 71, title: "Thinking Out Loud", artist: "Ed Sheeran", videoId: "lp-EO5I60KA" },
    { id: 72, title: "Kabira", artist: "Yeh Jawaani Hai Deewani", videoId: "k4Kl0Jh63Aw" },
    { id: 73, title: "Photograph", artist: "Ed Sheeran", videoId: "nSDgHBxUbVQ" },
    { id: 74, title: "Perfect", artist: "Ed Sheeran", videoId: "2Vv-BfVoq4g" },
    { id: 75, title: "Let Me Love You", artist: "DJ Snake ft. Justin Bieber", videoId: "SMs0GnYze34" },
    { id: 76, title: "Stay", artist: "Rihanna ft. Mikky Ekko", videoId: "pBJQAUxtm5g" },
    { id: 77, title: "Kun Faya Kun", artist: "Rockstar", videoId: "8G5dpdtbEuo" },
    { id: 78, title: "Agar Tum Saath Ho", artist: "Tamasha", videoId: "HuozHHd1y68" },
    { id: 79, title: "Thinking Bout You", artist: "Frank Ocean", videoId: "HJGlMDqDToY" },
    { id: 80, title: "Apna Time Aayega (Unplugged)", artist: "Gully Boy", videoId: "mWShNkyLeV8" },
  ],
  disgust: [
    { id: 81, title: "Thriller", artist: "Michael Jackson", videoId: "sOnqjkJTMaA" },
    { id: 82, title: "Back to Black", artist: "Amy Winehouse", videoId: "DPtdm3x-Ovw" },
    { id: 83, title: "Hurt", artist: "Johnny Cash", videoId: "8AHCfZTRGiI" },
    { id: 84, title: "Jab Tak", artist: "MS Dhoni", videoId: "Yr8Dqgp_seM" },
    { id: 85, title: "Uninvited", artist: "Alanis Morissette", videoId: "CS9OO0S5w2k" },
    { id: 86, title: "Stone Cold", artist: "Demi Lovato", videoId: "_OBlgSz8sSM" },
    { id: 87, title: "Skinny Love", artist: "Birdy", videoId: "cowNfaGT27c" },
    { id: 88, title: "Gimme Shelter", artist: "The Rolling Stones", videoId: "R3rnxQBizoU" },
    { id: 89, title: "Jar of Hearts", artist: "Christina Perri", videoId: "lrwD5b0pBjw" },
    { id: 90, title: "Angel", artist: "Sarah McLachlan", videoId: "rXnzt3BNR0c" },
  ],
  fear: [
    { id: 91, title: "Thriller", artist: "Michael Jackson", videoId: "sOnqjkJTMaA" },
    { id: 92, title: "Disturbia", artist: "Rihanna", videoId: "e2vBLd5EYW8" },
    { id: 93, title: "Nightmare", artist: "Halsey", videoId: "vjVkXlxsO8Q" },
    { id: 94, title: "Bring Me To Life", artist: "Evanescence", videoId: "kXYiU_JCYtU" },
    { id: 95, title: "Everybody Wants To Rule The World", artist: "Tears for Fears", videoId: "aGCdLKXNF3w" },
    { id: 96, title: "Ghostbusters", artist: "Ray Parker Jr.", videoId: "fPiwGIas0xk" },
    { id: 97, title: "Don’t Fear The Reaper", artist: "Blue Öyster Cult", videoId: "yL3ScjUOQsA" },
    { id: 98, title: "Badtameez Dil", artist: "Yeh Jawaani Hai Deewani", videoId: "3Id_Ye0gEP0" },
    { id: 99, title: "Gaslighting", artist: "Kesha", videoId: "sjZUl1TYDTg" },
    { id: 100, title: "Alive", artist: "Sia", videoId: "Z7FqenoY14Y" },
  ],
};

const thumbFor = (videoId) => `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

export default function MusicPlayer({ emotion }) {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [tab, setTab] = useState("recommended");
  const [favorites, setFavorites] = useState([]);

  const playerRef = useRef(null);

  const normalized = (emotion || "").toLowerCase().trim();
  const emotionSongs = playlists[normalized] || [];

  // auto pick first when emotion changes
  useEffect(() => {
    if (emotionSongs.length > 0) {
      setCurrentIndex(emotionSongs[0].id);
      setIsPlaying(false);
    } else {
      setCurrentIndex(null);
    }
  }, [emotion]);

  const currentSong =
    currentIndex !== null
      ? (tab === "favorites" ? favorites : emotionSongs).find((s) => s.id === currentIndex)
      : null;

  // progress tracking
  useEffect(() => {
    const timer = setInterval(() => {
      if (isPlaying && playerRef.current) {
        try {
          const t = playerRef.current.getCurrentTime();
          const d = playerRef.current.getDuration() || 0;
          setDurationSec(d);
          setProgressPct(d > 0 ? (t / d) * 100 : 0);
        } catch {}
      }
    }, 400);
    return () => clearInterval(timer);
  }, [isPlaying, currentIndex]);

  const handleSelect = (song) => {
    setCurrentIndex(song.id);
    if (playerRef.current) {
      playerRef.current.loadVideoById(song.videoId);
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const togglePlayPause = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    const list = tab === "favorites" ? favorites : emotionSongs;
    if (!currentSong) return;
    const idx = list.findIndex((s) => s.id === currentSong.id);
    const next = list[(idx + 1) % list.length];
    handleSelect(next);
  };

  const handlePrev = () => {
    const list = tab === "favorites" ? favorites : emotionSongs;
    if (!currentSong) return;
    const idx = list.findIndex((s) => s.id === currentSong.id);
    const prev = list[(idx - 1 + list.length) % list.length];
    handleSelect(prev);
  };

  const onPlayerReady = (e) => {
    playerRef.current = e.target;
    if (currentSong) {
      playerRef.current.loadVideoById(currentSong.videoId);
    }
  };

  const onPlayerStateChange = (e) => {
    if (e.data === 0) handleNext();
    if (e.data === 1) setIsPlaying(true);
    if (e.data === 2) setIsPlaying(false);
  };

  const handleSeek = (e) => {
    const pct = Number(e.target.value);
    if (!playerRef.current) return;
    const dur = playerRef.current.getDuration() || durationSec || 0;
    playerRef.current.seekTo((pct / 100) * dur, true);
    setProgressPct(pct);
  };

  const toggleFavorite = (song) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === song.id)
        ? prev.filter((f) => f.id !== song.id)
        : [...prev, song]
    );
  };

  const listToShow = tab === "favorites" ? favorites : emotionSongs;

  return (
    <>
      <div className="music-header">
        <h2 className="music-heading golden-text">🎶 Music</h2>
        <div className="tabs">
          <button
            className={`tab-btn ${tab === "recommended" ? "active" : ""}`}
            onClick={() => setTab("recommended")}
          >
            Recommended
          </button>
          <button
            className={`tab-btn ${tab === "favorites" ? "active" : ""}`}
            onClick={() => setTab("favorites")}
          >
            Favorites ❤️
          </button>
        </div>
      </div>

      <div className="songs-list">
        {tab === "favorites" ? (
          favorites.length > 0 ? (
            favorites.map((s) => (
              <div
                key={s.id}
                className={`song-card ${currentSong && currentSong.id === s.id ? "active" : ""}`}
                onClick={() => handleSelect(s)}
              >
                <img className="thumbnail" src={thumbFor(s.videoId)} alt={s.title} />
                <div className="song-info">
                  <div className="song-title">{s.title}</div>
                  <div className="song-artist">{s.artist}</div>
                </div>
                <button
                  className={`heart-btn ${favorites.some((f) => f.id === s.id) ? "liked" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(s);
                  }}
                >
                  ♥
                </button>
              </div>
            ))
          ) : (
            <div className="empty-msg golden-pulse">No favorites yet 🤖✨</div>
          )
        ) : !emotion ? (
          <div className="empty-msg golden-pulse">Detecting mood…</div>
        ) : listToShow.length > 0 ? (
          listToShow.map((s) => (
            <div
              key={s.id}
              className={`song-card ${currentSong && currentSong.id === s.id ? "active" : ""}`}
              onClick={() => handleSelect(s)}
            >
              <img className="thumbnail" src={thumbFor(s.videoId)} alt={s.title} />
              <div className="song-info">
                <div className="song-title">{s.title}</div>
                <div className="song-artist">{s.artist}</div>
              </div>
              <button
                className={`heart-btn ${favorites.some((f) => f.id === s.id) ? "liked" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(s);
                }}
              >
                ♥
              </button>
            </div>
          ))
        ) : (
          <div className="empty-msg">No songs available for this mood 😅</div>
        )}
      </div>

      <div className="now-playing-wrapper">
        {currentSong ? (
          <div className="now-playing">
            <img className="now-thumb" src={thumbFor(currentSong.videoId)} alt={currentSong.title} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="now-title">{currentSong.title}</div>
              <div className="now-artist">{currentSong.artist}</div>
              <input
                className="progress-bar"
                type="range"
                min="0"
                max="100"
                value={Number(progressPct.toFixed(2))}
                onChange={handleSeek}
              />
            </div>
            <div className="controls">
              <button className="control-btn" onClick={handlePrev}>⏮️</button>
              <button className="control-btn play-btn" onClick={togglePlayPause}>
                {isPlaying ? "⏸️" : "▶️"}
              </button>
              <button className="control-btn" onClick={handleNext}>⏭️</button>
            </div>
          </div>
        ) : (
          <div className="now-playing empty">Select a song to play</div>
        )}
      </div>

      <div style={{ height: 0, width: 0, overflow: "hidden" }}>
        <YouTube
          videoId={currentSong ? currentSong.videoId : ""}
          opts={{ height: "0", width: "0", playerVars: { autoplay: 0 } }}
          onReady={onPlayerReady}
          onStateChange={onPlayerStateChange}
        />
      </div>
    </>
  );
}
