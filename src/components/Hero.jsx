import React from 'react';
import { Play, Info } from 'lucide-react';

const Hero = ({ movie }) => {
    if (!movie) return <div className="hero" style={{ height: '400px' }}></div>;

    return (
        <header
            className="hero"
            style={{
                backgroundImage: `url(${movie.Poster !== 'N/A' ? movie.Poster : ''})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center 20%',
            }}
        >
            <div className="hero__gradient" />
            <div className="hero__contents">
                <h1 className="hero__title">{movie.Title}</h1>

                <div className="hero__buttons">
                    <button className="hero__button hero__button--play">
                        <Play size={20} fill="black" /> Play
                    </button>
                    <button className="hero__button hero__button--info">
                        <Info size={20} /> More Info
                    </button>
                </div>

                <h1 className="hero__description">
                    {movie.Plot ? movie.Plot.substring(0, 150) + "..." : "No description available."}
                </h1>
            </div>
        </header>
    );
};

export default Hero;
