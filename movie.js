const movieLibrary = {
    movies: [], //all films will be here

    //method of add movie
    addMovie(movie) {
        //check if there is the same movie
        const exists = this.movies.some(m => m.id === movie.id);

        if(exists) {
            return false;
        }

        this.movies.push(movie);
        return true;
    },

    removeMovieById(id){
        //need find movie's index
        const index = this.movies.findIndex(m => m.id === id);

        if(index === -1) {
            return false; //not found
        }

        this.movies.splice(index, 1);
        return true;
    },

    //find movie by title
    findMovieByTitle(title) {
        //toLowercase
        const lower = title.toLowerCase();

        const movie = this.movies.find(
            m => m.title.toLowerCase() === lower
        );
        return movie || null;
    },

    //find movies by genre
    getMoviesByGenre(genre) {
        const lowerGenre = genre.toLowerCase();

        return this.movies.filter(m =>
            m.genres.some(g => g.toLowerCase() === lowerGenre)
        );
    },

    //mark as watched
    markAsWatched(id) {
        const movie = this.movies.find(m => m.id === id);

        if(!movie) return false;

        movie.watched = true; //mark as watched
        return true;
    },

    //update rating
    updateRating(id, newReating) {
        if(newReating < 0 || newReating > 10){
            return false;
        }
        const movie = this.movies.find(m => m.id === id);

        if(!movie) return false;

        movie.rating = newReating; //update
        return true;
    },

    //get statictics
    getStatistics() {
        if(this.movies.length === 0) {
            return {
                totalMovies: 0,
                watchedCount: 0,
                unwatchedCOunt: 0,
                averageRating: 0,
                oldestYear: 0,
                newestYear: 0
            };
        }
        const movieValues = ObjectValues.length;

        const watched = movieValues(this.movies);
        const total = movieValues.length;

        const watchedCount = movieValues.filter(m => m.watched).length;
        const unwatched = total - watchedCount;

        //only films, which rating > 0
        const ratedMovies = movieValues.filter(m => m.rating > 0);

        const avgRating = 
            ratedMovies.reduce((sum, m) => sum + m.rating, 0) / 
            (ratedMovies.length || 1);

        //find oldest and newest years
        const years = movieValues.map(m => m.year);
        const oldestYear = Math.min(...years);
        const newestYear = Math.max(...years);

        return {
            totalMovies: total,
            watchedCount,
            unwatchedCOunt,
            awerageRating: Number(avgRating.toFixed(2)),
            oldestYear,
            newestYear
        };
    }
};

movieLibrary.addMovie({
  id: 1,
  title: "Blade Runner 2049",
  year: 2017,
  genres: ["sci-fi", "neo-noir"],
  rating: 9.2,
  watched: true
});

movieLibrary.addMovie({
  id: 2,
  title: "Interstellar",
  year: 2014,
  genres: ["sci-fi", "drama"],
  rating: 9.0,
  watched: false
});

movieLibrary.addMovie({
  id: 3,
  title: "Inception",
  year: 2010,
  genres: ["sci-fi", "thriller"],
  rating: 8.8,
  watched: false
});

movieLibrary.addMovie({
  id: 4,
  title: "The Godfather",
  year: 1972,
  genres: ["crime", "drama"],
  rating: 9.7,
  watched: true
});

movieLibrary.addMovie({
  id: 5,
  title: "The Matrix",
  year: 1999,
  genres: ["sci-fi", "action"],
  rating: 9.5,
  watched: true
});

console.log("All statistics:", movieLibrary.getStatistics());
console.log("Sci-fi movies:", movieLibrary.getMoviesByGenre("sci-fi"));
console.log("Find by title", movieLibrary.findMovieByTitle("blade runner 2049"));

//chages
movieLibrary.markAsWatched(2);
movieLibrary.updateRating(3, 8.5);
movieLibrary.removeMovieById(5);

console.log("Updated stats:", movieLibrary.getStatistics());