require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DOG_API_BASE = 'https://api.thedogapi.com/v1';
const DOG_API_KEY = process.env.DOG_API_KEY;

const dogApi = axios.create({
  baseURL: DOG_API_BASE,
  headers: DOG_API_KEY ? { 'x-api-key': DOG_API_KEY } : {},
});

if (!DOG_API_KEY) {
  console.warn('WARNING: DOG_API_KEY is not set. TheDogAPI now requires an API key. Set DOG_API_KEY in your environment or .env file.');
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

function handleApiError(res, error, fallbackMessage) {
  console.error(error.response ? error.response.data : error.message);
  if (!DOG_API_KEY) {
    return res.status(500).send('TheDogAPI requires an API key. Set DOG_API_KEY in your environment or .env file.');
  }
  return res.status(500).send(fallbackMessage);
}

async function fetchBreeds() {
  const response = await dogApi.get('/breeds');
  return response.data;
}

async function fetchRandomImages(count = 6, breedId) {
  const params = { size: 'small', limit: count };
  if (breedId) params.breed_id = breedId;

  const response = await dogApi.get('/images/search', { params });
  return response.data;
}

app.get('/', async (req, res) => {
  try {
    const breeds = await fetchBreeds();
    const images = await fetchRandomImages(6);
    res.render('index', { breeds, images, selectedBreed: null, searchQuery: '' });
  } catch (error) {
    console.error('GET / error:', error.response ? error.response.data : error.message);
    handleApiError(res, error, 'Failed to load dog images. Please try again later.');
  }
});

app.get('/breeds', async (req, res) => {
  try {
    const query = req.query.q || '';
    const breeds = await fetchBreeds();
    const filteredBreeds = breeds.filter((breed) =>
      breed.name.toLowerCase().includes(query.toLowerCase())
    );
    res.render('breeds', { breeds: filteredBreeds, query });
  } catch (error) {
    console.error('GET /breeds error:', error.response ? error.response.data : error.message);
    handleApiError(res, error, 'Failed to load breed list. Please try again later.');
  }
});

app.get('/search', async (req, res) => {
  try {
    const breedId = req.query.breed;
    const query = req.query.q || '';
    const breeds = await fetchBreeds();
    const selectedBreed = breeds.find((breed) => String(breed.id) === String(breedId));
    const images = await fetchRandomImages(12, breedId);
    const filteredBreeds = breeds.filter((breed) =>
      breed.name.toLowerCase().includes(query.toLowerCase())
    );

    res.render('index', {
      breeds: filteredBreeds,
      images,
      selectedBreed,
      searchQuery: query,
    });
  } catch (error) {
    console.error('GET /search error:', error.response ? error.response.data : error.message);
    handleApiError(res, error, 'Search failed. Please try again later.');
  }
});

app.listen(PORT, () => {
  console.log(`Dog app running at http://localhost:${PORT}`);
});
