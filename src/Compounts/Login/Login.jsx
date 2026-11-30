import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Login.module.css";

function About() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {success ? (
          <div className={styles.success}>
            <span className={styles.check}>✓</span>
            <h2 className={styles.title}>Welcome back!</h2>
            <p className={styles.subtitle}>{email}</p>
            <p className={styles.subtitle}>You're logged in successfully.</p>
            <Link to="/product" className={styles.btn}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className={styles.header}>
              <span className={styles.logo}>🧥</span>
              <h2 className={styles.title}>Welcome Back</h2>
              <p className={styles.subtitle}>Login to continue shopping</p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <div className={styles.inputBox}>
                  <span className={styles.icon}>✉️</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className={styles.input}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Password</label>
                <div className={styles.inputBox}>
                  <span className={styles.icon}>🔒</span>
                  <input
                    type={show ? "text" : "password"}
                    placeholder="••••••••"
                    className={styles.input}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className={styles.eye}
                    onClick={() => setShow(!show)}
                  >
                    {show ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className={styles.row}>
                <label className={styles.remember}>
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className={styles.forgot}>Forgot password?</a>
              </div>

              <button type="submit" className={styles.btn}>
                Login
              </button>
            </form>

            <p className={styles.signup}>
              Don't have an account? <a href="#">Sign up</a>
            </p>

            <Link to="/" className={styles.back}>← Back to Home</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default About;