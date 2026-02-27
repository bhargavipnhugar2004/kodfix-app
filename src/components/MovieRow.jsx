import React from 'react';

const MovieRow = ({ title, movies, isLargeRow }) => {
    return (
        <div className="row">
            <h2 className="row__title">{title}</h2>
            <div className="row__posters">
                {movies.map((movie) => (
                    <img
                        key={movie.imdbID}
                        className={`row__poster ${isLargeRow && "row__posterLarge"}`}
                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                        alt={movie.Title}
                        title={movie.Title}
                    />
                ))}
            </div>
        </div>
    );
};

export default MovieRow;
