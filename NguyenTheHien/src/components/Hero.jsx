import React from 'react';
import '../CSS/Hero.css';

const Hero = ({ featuredAnime }) => {
  if (!featuredAnime) return null;

  return (
    <div className="hero-container">
      <div className="hero-content">
        <h2 className="hero-title">Explore</h2>
        <p className="hero-subtitle">What are you gonna watch today?</p>
        <div className="hero-card">
          <img src={featuredAnime.image} alt={featuredAnime.movieName} className="hero-image" />         
          <div className="hero-overlay"></div>         
          <div className="hero-info">
            <h1 className="anime-title">{featuredAnime.movieName}</h1>
            <p className="anime-description">
              {featuredAnime.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;