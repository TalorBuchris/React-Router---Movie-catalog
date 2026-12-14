import { useNavigate, useParams } from "react-router";
import { movies } from "../data/movies";
import styles from "../style/Movie.module.css";

function Movie() {
  const { id } = useParams();
  const movie = movies.find((one) => one.id == id);
  const navigate = useNavigate();

  if (!movie) return <div>הסרט לא נמצא</div>;
  return (
    <div className={styles.allMovies}>
        <button onClick={() => {navigate('/movies')}} className="btnLogin">Back</button>
      <section className={styles.card}>
        <h1>{movie.title}</h1>
        <p>Year: {movie.year}</p>
        <span className={styles.genre}>{movie.genre}</span>
      </section>
    </div>
  );
}

export default Movie;
