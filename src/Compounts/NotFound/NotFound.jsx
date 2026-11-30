import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.glow}></div>

      <div className={styles.content}>
        <span className={styles.emoji}>🧥</span>

        <h1 className={styles.code}>404</h1>

        <h2 className={styles.title}>Looks like this page got lost</h2>

        <p className={styles.text}>
          The page you are looking for doesn't exist or has been moved.
          Let's get you back to something cozy.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.primary}>
            Back to Home
          </Link>
          <Link to="/product" className={styles.secondary}>
            Browse Hoodies
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;