# MoviePick Developer Manual

## 1. Introduction

MoviePick is a website that helps users find movies based on their interests. Users can choose a genre, minimum rating, and release year to find movies. They can also save movies to their favorites list and remove them whenever they want.

This manual explains how future developers can set up MoviePick and continue working on it.

## 2. Technologies Used

MoviePick uses these technologies:

- **HTML:** Creates the structure of the website.
- **CSS:** Controls how the website looks.
- **JavaScript:** Makes the website interactive.
- **Node.js:** Runs the backend server.
- **Express.js:** Handles requests between the frontend and backend.
- **Supabase:** Stores favorite movies.
- **TMDB API:** Provides movie information.
- **Swiper.js:** Displays movies in a slider.
- **SweetAlert2:** Shows popup messages.
- **Vercel:** Hosts the website online.

## 3. How to Install the Application

To run MoviePick on your computer, you need Node.js and npm installed.

Follow these steps:

1. Clone the MoviePick GitHub repository.
2. Open the project folder in VS Code.
3. Open the terminal inside the project folder.
4. Install the required packages:

```bash
npm install
```

5. Create a file named `.env` in the main project folder.
6. Add the following information:

```text
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
TMDB_API_KEY=your_tmdb_api_key
```

You need valid Supabase and TMDB credentials for the website to work.

## 4. How to Run the Application

After installing the packages and setting up the `.env` file, start the server by running:

```bash
node index.js
```

The server will run on port 3000.

Open your browser and visit:

```text
http://localhost:3000
```

To stop the server, press `Control + C` in the terminal.

## 5. Database Information

MoviePick uses Supabase to store favorite movies.

The database has a table called `favorites`.

The table contains these columns:

| Column | Purpose |
|---|---|
| id | Gives each favorite a unique ID |
| movie_id | Stores the TMDB movie ID |
| title | Stores the movie title |
| poster_path | Stores the movie poster location |
| release_date | Stores the movie release date |
| rating | Stores the movie rating |
| created_at | Stores when the movie was added |

Supabase allows MoviePick to save, display, and remove favorite movies.

## 6. API Routes

MoviePick has four backend API routes.

### 1. GET /api/movies

Gets movie information from the TMDB API.

It uses three filters:

- Genre
- Minimum rating
- Release year

Example:

```text
/api/movies?genre=28&rating=7&year=2024
```

### 2. GET /api/favorites

Gets all saved favorite movies from the Supabase database.

### 3. POST /api/favorites

Saves a movie to the Supabase database.

It stores the movie ID, title, poster, release date, and rating.

### 4. DELETE /api/favorites/:id

Removes a movie from the favorites table using its unique ID.

Example:

```text
/api/favorites/1
```

## 7. Frontend JavaScript Files

The JavaScript files are inside `public/js/`.

- `home.js`: Contains JavaScript for the Home page.
- `about.js`: Contains JavaScript for the About page.
- `movies.js`: Handles movie searches, recommendations, and favorites.

The frontend uses Fetch API calls to get and send information through the backend.

## 8. Known Issues

MoviePick's main features have been tested. However, there are a few things future developers should know:

- Movie information depends on the TMDB API working correctly.
- The website needs an internet connection.
- Supabase and TMDB credentials must be set up correctly.
- The movie filters currently have a limited number of genres and years.

## 9. Future Improvements

There are several ways MoviePick could be improved in the future:

- Add more movie genres.
- Add more release years.
- Give users more ways to filter movies.
- Show more information about each movie.
- Improve the website for mobile devices.
- Add user accounts so everyone can have their own favorites list.

## 10. How to Test the Application

Future developers can test MoviePick by following these steps:

1. Open the Home page.
2. Visit the About page.
3. Open the Movies page.
4. Choose a genre, minimum rating, and release year.
5. Click Find Movies and check the results.
6. Add a movie to favorites.
7. Try adding the same movie again to test duplicate prevention.
8. Remove a movie from favorites.
9. Refresh the page to make sure the changes were saved.

MoviePick does not currently have automated tests. These steps can be used to test the main features manually.

## 11. Project Folder Structure

The project files are organized like this:

```text
finalprojectinst377/
│
├── public/
│   ├── index.html
│   ├── about.html
│   ├── movies.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── home.js
│       ├── about.js
│       └── movies.js
│
├── index.js
├── package.json
├── package-lock.json
├── vercel.json
├── .gitignore
└── docs/
    └── DeveloperManual.md
```

The `.env` file stores private information and should not be uploaded to GitHub.

## 12. Deployment

MoviePick is set up to be deployed using Vercel.

To deploy the website:

1. Connect the GitHub repository to Vercel.
2. Add the required environment variables to Vercel.
3. Deploy the project.
4. Open the live website and test its features.

The required environment variables are:

- `SUPABASE_URL`
- `SUPABASE_KEY`
- `TMDB_API_KEY`

These keys should be kept private.
