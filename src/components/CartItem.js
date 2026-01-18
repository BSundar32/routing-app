import React from 'react';
import '../styles/CartItem.css';

function CartItem({ item, removeFromCart, updateQuantity }) {
  const itemTotal = item.price * item.quantity;

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  return (
    <div className="cart-item">
      <div className="item-image">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="item-details">
        <h4 className="item-title">{item.title}</h4>
        <p className="item-category">{item.category}</p>
        <div className="item-price">
          <span>${item.price.toFixed(2)}</span>
          <span className="per-unit"> per unit</span>
        </div>
      </div>

      <div className="quantity-control">
        <h5>Quantity</h5>
        <div className="quantity-buttons">
          <button 
            className="qty-btn minus"
            onClick={handleDecrease}
            title="Decrease quantity"
          >
            −
          </button>
          <input 
            type="number" 
            value={item.quantity}
            onChange={(e) => {
              const newQty = parseInt(e.target.value) || 0;
              if (newQty > 0) updateQuantity(item.id, newQty);
            }}
            className="qty-input"
            min="1"
          />
          <button 
            className="qty-btn plus"
            onClick={handleIncrease}
            title="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="item-total">
        <h5>Total</h5>
        <p className="total-price">${itemTotal.toFixed(2)}</p>
      </div>

      <button 
        className="btn-remove"
        onClick={() => removeFromCart(item.id)}
        title="Remove from cart"
      >
        🗑️ Remove
      </button>
    </div>
  );
}

export default CartItem;
