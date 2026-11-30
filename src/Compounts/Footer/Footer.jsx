import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for subscribing!");
    e.target.reset();
  };

  return (
     <footer id="footer" className={styles.footer}>   
      <div className={styles.container}>
        <div className={styles.grid}>

          {/* About */}
          <div>
            <h3 className={styles.brand}>Hug Wear 🧥</h3>
            <p className={styles.text}>
              Your home for the coziest and most stylish hoodies. We design
              premium quality hoodies made from soft cotton, built for comfort
              and made to last, whether you're at the gym, at university, or
              just out with friends.
            </p>
            <div className={styles.social}>
              <a href="#" className={styles.socialLink}>FB</a>
              <a href="#" className={styles.socialLink}>IG</a>
              <a href="#" className={styles.socialLink}>TT</a>
              <a href="#" className={styles.socialLink}>X</a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className={styles.title}>Shop</h4>
            <ul className={styles.list}>
              <li><Link to="/product/men" className={styles.link}>Men's Hoodies</Link></li>
              <li><Link to="/product/women" className={styles.link}>Women's Hoodies</Link></li>
              <li><Link to="/product/kids" className={styles.link}>Kids' Hoodies</Link></li>
              <li><Link to="/product/zipup" className={styles.link}>Zip-Up Hoodies</Link></li>
              <li><a href="#" className={styles.link}>New Arrivals</a></li>
              <li><a href="#" className={styles.link}>Sale</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className={styles.title}>Help</h4>
            <ul className={styles.list}>
              <li><a href="#" className={styles.link}>Size Guide</a></li>
              <li><a href="#" className={styles.link}>Shipping Info</a></li>
              <li><a href="#" className={styles.link}>Returns & Exchanges</a></li>
              <li><a href="#" className={styles.link}>Care Instructions</a></li>
              <li><a href="#" className={styles.link}>FAQ</a></li>
              <li><a href="#" className={styles.link}>Track Your Order</a></li>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className={styles.title}>Contact Us</h4>
            <p className={styles.contactItem}>📍 Cairo, Egypt</p>
            <p className={styles.contactItem}>📞 +20 100 000 0000</p>
            <p className={styles.contactItem}>✉️ support@hoodiehub.com</p>

            <h4 className={styles.title} style={{ marginTop: 24 }}>
              Get 10% off your first order
            </h4>
            <form className={styles.newsletter} onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email"
                className={styles.input}
                required
              />
              <button type="submit" className={styles.button}>
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} HoodieHub. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.link}>Privacy Policy</a>
            <a href="#" className={styles.link}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;