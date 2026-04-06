import { useState, useEffect } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./App.css";
import { FiSearch } from "react-icons/fi";
import Cart from "./Cart";

/* LOADER */
function Loader() {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p>Loading Da'Scentstory...</p>
    </div>
  );
}

/* TOAST */
function Toast({ message }) {
  return <div className="toast">{message}</div>;
}

/* DATA */
const productsData = [
  {
    id: 1,
    name: "Velvet Rose",
    price: 120,
    category: "Floral",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539",
    description: "A luxurious blend of rose and musk."
  },
  {
    id: 2,
    name: "Midnight Oud",
    price: 180,
    category: "Woody",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de",
    description: "Deep, rich oud for evening wear."
  }
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setTimeout(() => setLoading(false), 1200);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exist = cart.find((i) => i.id === product.id);

    if (exist) {
      setCart(cart.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }

    setToast(`${product.name} added`);
    setTimeout(() => setToast(""), 2000);
  };

  const total = cart.reduce((a, b) => a + b.price * b.qty, 0);

  if (loading) return <Loader />;

  return (
    <div>
    <nav className="nav">
  <div className="logo">
    <Link to="/">Da'Scentstory</Link>
  </div>

  <div className="nav-links">
    <a href="#">Shop</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
  </div>

  {/* RIGHT SIDE */}
  <div className="nav-actions">
    {/* SEARCH ICON */}
   <button className="icon-btn">
  <FiSearch />
</button>

    {/* BAG */}
   <button onClick={() => setOpenCart(true)}>
  Bag ({cart.length})
</button>
  </div>
</nav>

      <Routes>
        <Route path="/" element={<Home products={productsData} />} />
        <Route path="/product/:id" element={<Product addToCart={addToCart} />} />
        <Route path="/checkout" element={<Checkout total={total} />} />
      </Routes>

      {/* CART */}
      {/* <div className={`cart-drawer ${openCart ? "open" : ""}`}>
        <button onClick={() => setOpenCart(false)}>Close</button>
        <h2>Your Cart</h2>

        {cart.map(item => (
          <div key={item.id} className="cart-item">
            {item.name} x{item.qty}
          </div>
        ))}

        <h3>Total: ${total}</h3>

        <Link to="/checkout">
          <button>Checkout</button>
        </Link>
      </div> */}

{openCart && (
  <>
    <div 
      className="cart-overlay" 
      onClick={() => setOpenCart(false)} 
    />

    <div className={`cart-drawer ${openCart ? "open" : ""}`}>
      <Cart cart={cart} setOpenCart={setOpenCart} />
    </div>
  </>
)}

      {toast && <Toast message={toast} />}
    </div>
  );
}

/* HOME WITH FILTERS */
function Home({ products }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category ? p.category === category : true)
  );

  return (
    <div>
      <section className="hero">
  <img
    src="https://images.unsplash.com/photo-1543422655-ac1c6ca993ed?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    alt="hero"
    className="hero-bg"
  />

<div className="marquee">
  <div className="marquee-track">
    <div className="marquee-group">
      <span>Free shipping on all orders</span>
      <span>Free shipping on all orders</span>
    </div>

    <div className="marquee-group">
      <span>Free shipping on all orders</span>
      <span>Free shipping on all orders</span>
    </div>

    <div className="marquee-group">
      <span>Free shipping on all orders</span>
      <span>Free shipping on all orders</span>
    </div>
  </div>
</div>

  <div className="hero-overlay">
    <h1>
      LUXURY <br /> FRAGRANCES
    </h1>
    <p>Craft your signature scent</p>
    <button>Shop Now</button>
  </div>
</section>

      {/* FILTERS */}


      {/* PRODUCTS */}
      <div className="grid">
        {filtered.map(p => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to={`/product/${p.id}`}>
              <div className="card">
                <img src={p.image} />
                <div className="card-info">
                  <h3>{p.name}</h3>
                  <p>${p.price}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* PRODUCT */
function Product({ addToCart }) {
  const { id } = useParams();
  const product = productsData.find(p => p.id === Number(id));

  return (
    <motion.div
      className="product-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <img src={product.image} />
      <div>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>${product.price}</h3>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </motion.div>
  );
}

/* CHECKOUT PAGE */
function Checkout({ total }) {
  const navigate = useNavigate();

  return (
    <motion.div
      className="checkout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1>Checkout</h1>
      <p>Total: ${total}</p>

      <input placeholder="Full Name" />
      <input placeholder="Address" />
      <input placeholder="Card Number" />

      <button onClick={() => navigate("/")}>
        Complete Order
      </button>
    </motion.div>
  );
}