import styles from "./Card.module.css";

function Card(props) {
    console.log(props)
    let item = props.data
  return (
    <>
      
        <div className={styles.card}>
      <div className={styles.imgBox}>
        <img src={ item.img} alt={ item.name} />
      </div>

      <div className={styles.body}>
        <h5 className={styles.name}>{ item.name}</h5>
        <p className={styles.price}>{ item.price} EGP</p>
        <button className={styles.btn}>Add to Cart</button>
      </div>
    </div>
    
  
    </>
  )
}

export default Card
