import { Link } from "react-router-dom";
import "./Header.css";
import { useContext } from "react";
import { AppContext } from "../App";

const Header = () => {
  const { cartItem } = useContext(AppContext);

  return (
    <div className="header">
      <div className="logo">
        <h2>Stuff Court</h2>
      </div>

      <ul className="list">
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/Cart"}>
            {" "}
            <span>{cartItem.length}</span> View Cart
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Header;
