# Developer Manual

## 1. How to Install the Application

1. Download or clone the MoviePick GitHub repository.
2. Open the project folder in the terminal.
3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env` file in the main project folder.
5. Add the following environment variables:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
TMDB_API_KEY=your_tmdb_api_key
```

## 2. How to Run the Application

1. Open the project folder in the terminal.
2. Start the server:

```bash
node index.js
```

3. Open a browser and go to:

```text
http://localhost:3000
```

4. To stop the server, press `Ctrl + C` in the terminal.

## 3. API Routes

### GET /api/movies

Gets movies from the TMDB API.

It uses these query parameters:

- `genre`: Filters movies by genre.
- `rating`: Sets the minimum movie rating.
- `year`: Filters movies by release year.

### GET /api/favorites

Gets all saved favorite movies from the Supabase database.

### POST /api/favorites

Adds a movie to the favorites database.

It uses these fields:

- `movie_id`
- `title`
- `poster_path`
- `release_date`
- `rating`

### DELETE /api/favorites/:id

Removes a saved movie from the favorites database using its ID.

## 4. Frontend JavaScript Files

- `home.js`: Handles the Home page features.
- `about.js`: Handles the About page features.
- `movies.js`: Handles movie searches and favorites.

## 5. How to Test the Application

The project does not have automated tests. The features can be tested manually.

1. Open the Home page and check that the page loads.
2. Open the About page and check that the content appears.
3. Open the Movies page.
4. Select a genre, rating, and year.
5. Click the Find Movies button and check that movies appear.
6. Add a movie to favorites.
7. Check that the movie appears in the favorites section.
8. Try adding the same movie again.
9. Remove a movie from favorites and check that it disappears.

## 6. Known Issues

- Movie results depend on the TMDB API.
- An internet connection is required.
- The application needs the correct API keys to work.
- The available genres and release years are limited to the options on the Movies page.

## 7. Future Improvements

- Add more movie genres and release years.
- Add more search filters.
- Show more information about each movie.
- Improve the mobile layout.
- Add user accounts so users can have their own favorites.
