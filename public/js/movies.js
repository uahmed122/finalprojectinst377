async function getMovies() {


    const genre = document.getElementById("genre").value;
    const rating = document.getElementById("rating").value;
    const year = document.getElementById("year").value;

    document.querySelector(".swiper-wrapper").innerHTML = "";



    await fetch(`/api/movies?genre=${genre}&rating=${rating}&year=${year}`)
        .then(response => response.json())
        .then(movies => {



            movies.forEach(movie => {
                document.querySelector(".swiper-wrapper").innerHTML += `
                    <div class="swiper-slide">
                    
                        <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}">
                        <h3>${movie.title}</h3>
                        <p>Rating: ${movie.vote_average}</p>

                        <button onclick='saveFavorite(${movie.id}, ${JSON.stringify(movie.title)}, ${JSON.stringify(movie.poster_path)}, ${JSON.stringify(movie.release_date)}, ${movie.vote_average})'>
                            Add to Favorites
                        </button>
                    </div>
                `;


            });

            const swiper = new Swiper('.swiper', {
                    direction: 'horizontal',
                    slidesPerView: 3,
                    spaceBetween: 20,
                    loop: false,


    


                pagination: {
                    el: '.swiper-pagination',
                    clickable: true
                },

                navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev'
                },
            });
        });
}

getMovies();



async function saveFavorite(id, title, poster, date, rating) {

    await fetch("/api/favorites")
        .then(response => response.json())
        .then(favorites => {

            const alreadySaved = favorites.some(movie => movie.movie_id == id);

            if (alreadySaved) {
                Swal.fire({
                    title: "Already Saved!",
                    text: title + " is already in your favorites.",
                    icon: "info"
                });

                return;
            }

            fetch("/api/favorites", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    movie_id: id,
                    title: title,
                    poster_path: poster,
                    release_date: date,
                    rating: rating
                })
            })
                .then(response => response.json())
                .then(data => {
                    document.getElementById("favoriteList").innerHTML = "";
                    getFavorites();

                    Swal.fire({
                        title: "Added to Favorites!",
                        text: title + " was saved successfully.",
                        icon: "success"
                    });
                });
        });
}



 

function getFavorites() {

    
    fetch("/api/favorites")
        .then(response => response.json())
        .then(favorites => {
            favorites.forEach(movie => {
                document.getElementById("favoriteList").innerHTML += `
                    <div>
                        <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}">
                        <h3>${movie.title}</h3>
                        <p>Rating: ${movie.rating}</p>

                        <button onclick="removeFavorite(${movie.id})">
                                Remove
                        </button>
                    </div>

                `;

                
            });
        });
}

getFavorites();


function removeFavorite(id) {
    
    fetch(`/api/favorites/${id}`, {
        method: "DELETE"
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("favoriteList").innerHTML = "";
        getFavorites();
    });

    Swal.fire({
            title: "Removed!",
            text: "Movie removed from your favorites.",
            icon: "success"
        });
}