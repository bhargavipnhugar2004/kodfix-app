import axios from 'axios';

const API_KEY = 'fc1fef96'; // Verified working key
const BASE_URL = 'https://www.omdbapi.com/';

const api = axios.create({
  baseURL: BASE_URL,
});

export const fetchMovies = async (searchTerm, type = 'movie') => {
  try {
    const response = await api.get('', {
      params: {
        apikey: API_KEY,
        s: searchTerm,
        type: type,
      },
    });
    return response.data.Search || [];
  } catch (error) {
    console.error(`Error fetching movies for ${searchTerm}:`, error);
    return [];
  }
};

export const fetchMovieDetails = async (id) => {
  try {
    const response = await api.get('', {
      params: {
        apikey: API_KEY,
        i: id,
        plot: 'full',
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching movie details for ${id}:`, error);
    return null;
  }
};

export const fetchMovieByTitle = async (title) => {
  try {
    const response = await api.get('', {
      params: {
        apikey: API_KEY,
        t: title,
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching movie by title ${title}:`, error);
    return null;
  }
};

export default api;
