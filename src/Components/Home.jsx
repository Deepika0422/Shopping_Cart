import { useEffect, useState } from "react";
import Products from "./Products";
import "./Home.css";

const Home = () => {
  const [product, setProduct] = useState([]);

  const Items = async () => {
    const url = await fetch("https://fakestoreapi.com/products");
    const data = await url.json();
    setProduct(data);
  };

  useEffect(() => {
    Items();
  }, []);

  return (
    <div className="home">
      {product.map((item) => (
        <Products key={item.id} item={item} />
      ))}
    </div>
  );
};

export default Home;
