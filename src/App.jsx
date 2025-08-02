import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Cart from "./Components/Cart";
import { createContext, useState } from "react";

export const AppContext = createContext();

function App() {
  const [cartItem, setCartItem] = useState([]);
  return (
    <div className="container">
      <AppContext.Provider value={{ cartItem, setCartItem }}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Cart" element={<Cart />} />
          </Routes>
        </BrowserRouter>
      </AppContext.Provider>
    </div>
  );
}

export default App;
