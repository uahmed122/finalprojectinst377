const { createClient } = require("@supabase/supabase-js");

const dotenv = require("dotenv");



dotenv.config();




const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);



const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
console.log("Express loaded");

// Connect frontend files
app.use(express.static(path.join(__dirname, "public")));

// Start server
console.log("Starting server...");
const PORT = process.env.PORT || 3000;



app.get("/api/movies", async (req, res) => {
    try {
        const genre = req.query.genre;
        const rating = req.query.rating;
        const year = req.query.year;

        const response = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${process.env.TMDB_API_KEY}&with_genres=${genre}&vote_average.gte=${rating}&primary_release_year=${year}`
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        res.json(data.results);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get("/api/favorites", async (req, res) => {
    const { data, error } = await supabase
        .from("favorites")
        .select("*");

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.json(data);
});

app.post("/api/favorites", async (req, res) => {
    const { movie_id, title, poster_path, release_date, rating } = req.body;

    const { data, error } = await supabase
        .from("favorites")
        .insert([
            {
                movie_id: movie_id,
                title: title,
                poster_path: poster_path,
                release_date: release_date,
                rating: rating
            }
        ])
        .select();

    res.json(data);
});

app.delete("/api/favorites/:id", async (req, res) => {
    const id = req.params.id;

    const { data, error } = await supabase
        .from("favorites")
        .delete()
        .eq("id", id)
        .select();

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.json(data);
});


if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;

