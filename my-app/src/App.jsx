
import "./index.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2,499",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      name: "Laptop",
      price: "₹45,999",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 4,
      name: "Mobile Phone",
      price: "₹15,999",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80",
    },
  ];

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">amazon</div>

        <input
          type="text"
          placeholder="Search Amazon"
          className="search"
        />

        <div className="nav-links">
          <span>Account</span>
          <span>Orders</span>
          <span>Cart 🛒</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Welcome to Amazon</h1>
          <p>Shop Everything You Need</p>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Amazon Clone</p>
      </footer>
    </div>
  );
}

export default App;

