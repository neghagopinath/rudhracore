import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";
import Navbar from "../components/Navbar";

function Home() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  return (
    <div className="container">
     <Navbar cartCount={cart.length} />

<input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

<br /><br />

<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option>All</option>
  <option>Accessories</option>
  <option>Electronics</option>
</select>

      <h2>🛒 Cart ({cart.length})</h2>

      <div className="product-grid">
        {products
  .filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  })
  .map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      addToCart={addToCart}
    />
  ))}
      </div>

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}

export default Home;