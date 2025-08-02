import { useContext, useEffect, useState } from "react";
import "./Cart.css";
import { AppContext } from "../App";

const Cart = () => {
  const { cartItem } = useContext(AppContext);

  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(cartItem.reduce((accu, curr) => accu + parseInt(curr.price), 0));
  }, [cartItem]);

  return (
    <div className="Cart">
      {cartItem.map((item) => (
        <div className="cart-product" key={item.id}>
          <img src={item.image} height={100} width={100} />
          <div className="cart-details">
            <p>{item.title}</p>
            <p className="price">Price : {item.price}</p>
            <p>Ratings : {item.rating.rate}</p>
            <p className="count">{item.rating.count} Products left</p>
            <div className="buttons">
              <button className="remove">Remove Item</button>
              <button className="buy">Buy Item</button>
            </div>
          </div>
        </div>
      ))}
      <div className="total">
        <h2>Total Items in the Cart : {cartItem.length}</h2>
        <br />
        <h2>Total Amount : {total}</h2>
      </div>
    </div>
  );
};

export default Cart;
