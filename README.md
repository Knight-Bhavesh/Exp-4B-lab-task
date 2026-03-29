# Dog API Express Website

A Node.js and Express web app that integrates with [TheDogAPI](https://api.thedogapi.com/v1) to display random dog images, list dog breeds, and filter images by breed.

## Features

- Home page that shows random dog images
- Breed search and filter functionality
- Breed list page with basic breed information
- Server-side Axios requests to TheDogAPI
- EJS templating for dynamic HTML rendering

## Prerequisites

- Node.js 18+ installed
- npm available in your environment
- A valid TheDogAPI API key

## Setup

1. Clone or copy the project into your local workspace.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root with your TheDogAPI key:

```env
DOG_API_KEY=your_api_key_here
```

4. Start the server:

```bash
npm start
```

5. Open the app in your browser:

```text
http://localhost:3000
```

## Project Structure

- `server.js` — Express server with routes for `/`, `/breeds`, and `/search`
- `package.json` — project metadata and dependencies
- `views/` — EJS templates for the home page and breed list
- `public/style.css` — global styling
- `.env` — environment variable for TheDogAPI key

## API Integration

The app uses Axios to fetch data from TheDogAPI:

- `/v1/breeds` for the breed list
- `/v1/images/search` for random or breed-filtered images

The API key is sent via the `x-api-key` header.

## Notes

- If `DOG_API_KEY` is not set, the server will log a warning and show a helpful error message in the browser.
- Use a valid API key from [TheDogAPI](https://docs.thedogapi.com/) to avoid authentication errors.

## Troubleshooting

- If the site returns a `403` or authentication error, verify that `DOG_API_KEY` is correctly set in `.env`.
- If port `3000` is already in use, set a different port before running:

```bash
PORT=3000 npm start
```
