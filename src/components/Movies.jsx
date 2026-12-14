import { Link } from "react-router";
import { movies } from "../data/movies";
import styles from "../style/Movies.module.css";

function Movies() {
  return (
    <div className={styles.allMovies}>
      {movies.map((oneMovie) => {
        return (
          <Link key={oneMovie.id} to={`/movies/${oneMovie.id}`} className={styles.card}>
            <section key={oneMovie.id}>
              <h2>{oneMovie.title}</h2>
              <p>Year: {oneMovie.year}</p>
              <span className={styles.genre}>{oneMovie.genre}</span>
            </section>
          </Link>
        );
      })}
    </div>
  );
}

export default Movies;
