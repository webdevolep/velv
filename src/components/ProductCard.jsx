import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      {product.discount && <span className="badge-discount">-{product.discount}%</span>}
      <img 
        src={product.image || '/images/product-placeholder.jpg'} 
        alt={product.title} 
        className="product-img"
        onError={(e) => { e.target.src = 'https://via.placeholder.com/200'; }}
      />
      <h3 className="product-title">{product.title}</h3>
      <div className="product-price-block">
        <span className="current-price">{product.price} сум</span>
        {product.oldPrice && <span className="old-price">{product.oldPrice} сум</span>}
      </div>
      <a 
        href={`https://t.me/guzal_velv?text=Здравствуйте!%20Хочу%20заказать:%20${encodeURIComponent(product.title)}`} 
        target="_blank" 
        rel="noreferrer" 
        className="btn-order"
      >
        Заказать в Telegram
      </a>
    </div>
  );
};

export default ProductCard;