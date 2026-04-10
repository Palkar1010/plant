export default function Header({ setPage, cartCount }) {
    return (
      <header className="header">
        <h2>🌸 Flower Shop</h2>
        <nav>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("cart")}>Cart ({cartCount})</button>
        </nav>
      </header>
    );
  }