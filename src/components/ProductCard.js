import React from 'react';
import '../styles/ProductCard.css';

function ProductCard({ product, addToCart, isInCart, cartItem }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        <div className="rating-badge">★ {product.rating?.rate || 'N/A'}</div>
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        
        <p className="product-description">
          {product.description.length > 100 
            ? product.description.substring(0, 100) + '...' 
            : product.description}
        </p>
        
        <div className="product-category">
          <span className="category-badge">{product.category}</span>
        </div>
        
        <div className="product-footer">
          <div className="price-section">
            <span className="product-price">${product.price.toFixed(2)}</span>
          </div>
          
          <button 
            className={`btn-add-cart ${isInCart ? 'in-cart' : ''}`}
            onClick={() => addToCart(product)}
          >
            {isInCart ? `✓ Add More (${cartItem?.quantity || 0})` : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
