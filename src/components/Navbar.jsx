import { useState, useRef } from "react";
import { NavLink } from "react-router-dom";

import '../styles/Navbar.css';

import bgMusic from '../assets/background-music.mp3';
import musicOn from '../assets/music-on.png';
import musicOff from '../assets/music-off.png';

export default function Navbar() {
   const [isMusicPlaying, setIsMusicPlaying] = useState(false);
   const audioRef = useRef(null);

   function toggleMusic() {
        if (isMusicPlaying) {
            audioRef.current.pause();
            setIsMusicPlaying(false);
        } else {
            audioRef.current.volume = 0.1;
            audioRef.current.play();
            setIsMusicPlaying(true);
        }
   }

    return (
        <nav className="navbar">
            <audio ref={audioRef} src={bgMusic} loop />
            <div className="nav-brand">
                <h2>My Little Pony Lovers</h2>
            </div>
            <div className="nav-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/tests">Tests</NavLink>
            </div>
            <div className="nav-music">
                <button className="music-btn" onClick={toggleMusic}>
                    <img src={isMusicPlaying ? musicOn : musicOff} alt="Music Toggle" />
                </button>
            </div>
        </nav>
    );
}