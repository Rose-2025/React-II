
import { Routes, Route, Link } from 'react-router-dom';
import Home from "./page/Home.jsx";
import Products from "./page/Products.jsx";
import Cart from "./page/Cart.jsx";


function App() {
  return (
    <div>
      <nav>
        <Link to ="/">Home</Link> |
        <Link to ="/products">Products</Link> |
        <Link to ="/cart">Cart</Link>|
      </nav>

      <Routes>
        <Route path ="/" element ={<Home/>} />
        <Route path ="/products" element ={<Products/>} />
        <Route path ="/cart" element ={<Cart/>} />

      </Routes>
    </div>
  );
}

export default App;