import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import { fetchMovies, fetchMovieDetails, fetchMovieByTitle } from './services/api';
import './index.css';

function App() {
  const [categories, setCategories] = useState([
    { title: "Recommended for You", movies: [], isSpecial: true },
    { title: "Trending Now", query: "Action", movies: [] },
    { title: "New Releases", query: "2024", movies: [] },
    { title: "Top Rated", query: "Thriller", movies: [] },
  ]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Specific movies from your reference image
        const imageTitles = [
          "Battle Los Angeles", "Rebel Ridge", "Wanted",
          "Hidden Strike", "Mile 22", "Extraction 2",
          "Mad Max Fury Road", "Outside the Wire", "Triple Frontier"
        ];

        console.log("Fetching special movies...");
        const imageMovies = await Promise.all(
          imageTitles.map(title => fetchMovieByTitle(title))
        );

        const validImageMovies = imageMovies.filter(m => m && m.Response !== "False" && m.Poster !== "N/A");
        console.log("Fetched movies count:", validImageMovies.length);

        const otherCategories = await Promise.all(
          categories.slice(1).map(async (cat) => {
            const movies = await fetchMovies(cat.query);
            return { ...cat, movies };
          })
        );

        setCategories([
          { ...categories[0], movies: validImageMovies },
          ...otherCategories
        ]);

        if (validImageMovies.length > 0) {
          const featured = validImageMovies.find(m => m.Title.toLowerCase().includes("mad max")) || validImageMovies[0];
          setFeaturedMovie(featured);
        }
      } catch (error) {
        console.error("Error loading app data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <Hero movie={featuredMovie} />

      {categories.map((cat, index) => (
        <MovieRow
          key={cat.title}
          title={cat.title}
          movies={cat.movies}
          isLargeRow={index === 0 || cat.isSpecial}
        />
      ))}

      <footer style={{
        padding: '50px 4%',
        textAlign: 'center',
        color: '#b3b3b3',
        fontSize: '0.8rem'
      }}>
        © 2026 KODFIX - Netflix Clone for Demo Purposes
      </footer>
    </div>
  );
}

export default App;
