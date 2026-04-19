import React, { useState } from 'react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import NewRelease from "./components/NewRelease";
import { animeData } from './data';
import './App.css';

function App() {
  const [selectedAnime, setSelectedAnime] = useState(animeData[0]);

  const handleSelectAnime = (anime) => {
    setSelectedAnime(anime);
  };

  return (
    <div className="App">
      <Navbar />
      <Hero featuredAnime={selectedAnime} />
      <NewRelease onAnimeClick={handleSelectAnime} />
    </div>
  );
}

export default App;