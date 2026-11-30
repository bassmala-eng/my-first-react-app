import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <div className="navbar navbar-dark bg-black sticky-top">
      <nav className={`navbar navbar-expand-lg ${styles.navbar}`}>
        <div className="container">

          <Link className={`navbar-brand ${styles.logo}`} to="/">
            Hug Wear 🧥<span>.</span>
          </Link>

          <button
            className={`navbar-toggler ${styles.toggler}`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#roseaMenu"
            aria-controls="roseaMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="roseaMenu">
            <ul className="navbar-nav ms-auto align-items-lg-center">

              <li className="nav-item">
                <Link className={`nav-link ${styles.navLink}`} to="/Home">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className={`nav-link ${styles.navLink}`} to="/login">
                  Login
                </Link>
              </li>

              <li className="nav-item">
                <Link className={`nav-link ${styles.navLink}`} to="/product">
                  Product
                </Link>
              </li>

              <li className="nav-item">
                <a className={`nav-link ${styles.navLink}`} href="#footer">
                 Footer
               </a>
              </li>

              <li className="nav-item">
                <a className={`nav-link ${styles.cart}`} href="#Cart" aria-label="Shopping bag">
                  <i className="fa-solid fa-bag-shopping"></i>
                </a>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </div>
  );
}

export default Navbar;