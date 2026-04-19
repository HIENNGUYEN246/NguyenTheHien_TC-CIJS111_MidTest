import React from 'react';
import '../CSS/AnimeCard.css';

const AnimeCard = ({ anime, onClick }) => {
  return (
    <div className="anime-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="card-image-wrapper">
        <img src={anime.image} alt={anime.movieName} className="card-image" />
        <div className="card-episode">Episode {anime.episode}</div>
      </div>
      <h3 className="card-name">{anime.movieName}</h3>
    </div>
  );
};

export default AnimeCard;