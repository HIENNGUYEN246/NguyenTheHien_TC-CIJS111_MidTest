import React from 'react';
import { animeData } from '../data';
import AnimeCard from './AnimeCard';
import '../CSS/NewRelease.css';

const NewRelease = ({ onAnimeClick }) => {
  const listAnime = animeData; 

  return (
    <section className="new-release-container">
      <h2 className="section-title">New Release</h2>
      <div className="anime-grid">
        {listAnime.map((anime) => (
          <AnimeCard 
            key={anime.id} 
            anime={anime} 
            onClick={() => onAnimeClick(anime)}
          />
        ))}
      </div>
    </section>
  );
};

export default NewRelease;