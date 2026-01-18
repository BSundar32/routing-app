import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import '../styles/CartPage.css';

function CartPage({ cart, removeFromCart, updateQuantity }) {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const discount = subtotal * 0.1;
  const total = subtotal - discount;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Add some products to get started!</p>
          <Link to="/" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-header">
              <h3>Items in Cart</h3>
            </div>
            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
              />
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h2>Order Summary</h2>
              
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="summary-row discount-row">
                <span>Discount (10%):</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
              
              <div className="summary-row divider"></div>
              
              <div className="summary-row total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="btn-checkout">Proceed to Checkout</button>
              <Link to="/" className="btn-continue">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
