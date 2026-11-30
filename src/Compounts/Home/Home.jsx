import styles from "./Home.module.css";
import heroImg from "../images/look-03.webp";
import hd1 from "../images/hd1.jpg";
import hd2 from "../images/hd2.webp";
import hd3 from "../images/hd3.webp";
import hd4 from "../images/hd4.webp";
import { Link } from "react-router-dom";


const categories = [
  { name: "Men", path: "men" },
  { name: "Women", path: "women" },
  { name: "Kids", path: "kids" },
  { name: "Zip-Up", path: "zipup" },
];

const products = [
  { id: 1, name: "Classic Black Hoodie", price: 650, img: hd1 },
  { id: 2, name: "Burgundy Hoodie", price: 720, img: hd2 },
  { id: 3, name: "Gray Hoodie", price: 780, img: hd3 },
  { id: 4, name: "Brown Hoodie", price: 690, img: hd4 },
];
const features = [
  { icon: "🧵", title: "Soft Premium Cotton", text: "Cozy fabric that stays soft wash after wash." },
  { icon: "🚚", title: "Fast Shipping", text: "Delivery to all governorates in 2-4 days." },
  { icon: "🔄", title: "Easy Returns", text: "Not the right size? Exchange within 14 days." },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <span className={styles.tag}>New Collection 2026</span>
          <h1 className={styles.heroTitle}>Stay Cozy.<br />Look Amazing.</h1>
          <p className={styles.heroDesc}>
            Premium hoodies designed for comfort and made to turn heads,
            wherever you go.
          </p>
          <Link to="/product" className="btn btn-dark btn-lg">
             Shop Now
            </Link>
        </div>
        <div className={styles.heroImg}>
         <img src={heroImg} alt="Hoodie" />
        </div>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
          <div className={styles.grid4}>
  {categories.map((c) => (
    <Link
      key={c.path}
      className={styles.btn}
      to={`/product/${c.path}`}
    >
      {c.name}
    </Link>
  ))}
</div>
      </section>

      {/* Best sellers */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Best Sellers</h2>
        <div className={styles.grid4}>
          {products.map((p) => (
            <div key={p.id} className={styles.card}>
              <img src={p.img} alt={p.name} />
              <div className={styles.cardBody}>
                <h5>{p.name}</h5>
                <p className={styles.price}>{p.price} EGP</p>
                <button className="btn btn-dark btn-sm">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className={styles.features}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Why HoodieHub?</h2>
          <div className={styles.grid3}>
            {features.map((f) => (
              <div key={f.title} className={styles.feature}>
                <span>{f.icon}</span>
                <h5>{f.title}</h5>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className={styles.banner}>
        <h2>Get 10% Off Your First Order</h2>
        <p>Use code HOODIE10 at checkout.</p>
        <button className="btn btn-light btn-lg">Start Shopping</button>
      </section>
    </>
  );
}

export default Home;