export default function FlowerCard({ flower, addToCart }) {
    return (
      <div className="card">
        <img className="flower-img" src={flower.img} alt={flower.name} />
        <h4>{flower.name}</h4>
        <p>₹{flower.price}</p>
        <button onClick={() => addToCart(flower)}>Add to Cart</button>
      </div>
    );
  }