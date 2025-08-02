import { AppContext } from "../App";
import "./Products.css";
import { useContext, useState } from "react";

const Products = ({ item }) => {
  const { cartItem, setCartItem } = useContext(AppContext);

  const name =
    item.title.length > 20 ? item.title.substring(0, 20) + "..." : item.title;

  const [fullName, setFullName] = useState(
    item.title.length > 20 ? item.title.substring(0, 20) + "..." : item.title
  );

  const handleName = () => {
    setFullName(item.title);
  };

  const handleDot = () => {
    setFullName(item.title.substring(0, 20) + "...");
  };

  const AddCart = () => {
    setCartItem([...cartItem, item]);
  };
  const RemoveCart = () => {
    setCartItem(cartItem.filter((c) => c.id !== item.id));
  };

  const isInCart = cartItem.some((cart) => cart.id === item.id);

  return (
    <div className="product" key={item.id}>
      <img src={item.image} height={100} width={100} />
      <div className="details">
        <p className="name" onMouseEnter={handleName} onMouseLeave={handleDot}>
          {fullName}
        </p>
        <p className="price">Price : {item.price}</p>
        <p className="ratings">Ratings : {item.rating.rate}</p>
        <p className="count"> {item.rating.count} products left</p>

        {isInCart ? (
          <button onClick={RemoveCart} className="remove">
            Remove From Cart
          </button>
        ) : (
          <button onClick={AddCart}>Add To Cart</button>
        )}
      </div>
    </div>
  );
};

export default Products;
