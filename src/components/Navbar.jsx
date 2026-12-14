import { NavLink } from "react-router";
import styles from "../style/Navbar.module.css";
import { useAuth } from "../auth";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className={styles.navbar}>
      <div>
        <NavLink to={"/"} className={styles.navLink}>
          Home
        </NavLink>
        <NavLink to={"/movies"} className={styles.navLink}>
          All Movies
        </NavLink>
      </div>

      {!user ? (
        <div>
          <NavLink to={"/login"} className={styles.navLink}>
            Login
          </NavLink>
        </div>
      ) : (
        <div>
          <p>
            {user}
            <span>👤</span>
          </p>
          <button className={styles.btn} onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
