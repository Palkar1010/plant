export default function Cart({ cart }) {
    return (
      <div className="cart">
        <h2>Your Cart 🛒</h2>
        {cart.length === 0 ? <p>No items</p> : null}
  
        {cart.map((item, i) => (
          <p key={i}>{item.name} - ₹{item.price}</p>
        ))}
      </div>
    );
  }