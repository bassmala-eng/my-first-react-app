import { useParams } from "react-router-dom";
import styles from "./Product.module.css";
import Card from "./../Card/Card";

import men1 from "../images/men1.jpg";
import men2 from "../images/men2.jpg";
import men3 from "../images/men3.jpg";

import women4 from "../images/women4.jpg";
import women5 from "../images/women5.jpg";
import women6 from "../images/women6.jpg";

import kids7 from "../images/kids7.jpg";
import kids8 from "../images/kids8.jpg";
import kids9 from "../images/kids9.jpg";

import up10 from "../images/up10.jpg";
import up11 from "../images/up11.jpg";
import up12 from "../images/up12.jpg";

const allProducts = {
  men: [
    { id: 1, img: men1, name: "Burgundy Hoodie", price: 650 },
    { id: 2, img: men2, name: "Grey Hoodie", price: 720 },
    { id: 3, img: men3, name: "Olive Green Hoodie", price: 800 },
  ],
  women: [
    { id: 4, img: women4, name: "Pink Hoodie", price: 600 },
    { id: 5, img: women5, name: "Beige Hoodie", price: 700 },
    { id: 6, img: women6, name: "White Hoodie", price: 900 },
  ],
  kids: [
    { id: 7, img: kids7, name: "Beige Kids Hoodie", price: 450 },
    { id: 8, img: kids8, name: "Kids White Hoodie", price: 450 },
    { id: 9, img: kids9, name: "Kids Navy Hoodie", price: 450 },
  ],
  zipup: [
    { id: 10, img: up10, name: "Black Zip-Up", price: 780 },
    { id: 11, img: up11, name: "Purple Zip-Up", price: 800 },
    { id: 12, img: up12, name: "Navy Zip-Up", price: 800 },
  ],
};

function Product() {
  const { category } = useParams();

  const items = category
    ? allProducts[category] || []
    : Object.values(allProducts).flat();

  return (
    <div className={styles.productsPage}>
      <div className={styles.productsGrid}>
        {items.map((item) => {
          return <Card key={item.id} data={item} />;
        })}
      </div>
    </div>
  );
}

export default Product;