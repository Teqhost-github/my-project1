import React from 'react'

const ProductCard = ({ product }) => {
  const { id, title, price, description, image } = product

  return (
    <div className="product-card">
      <img 
        src={image} 
        alt={title} 
        className="product-image"
      />
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <div className="product-price">¥{price}</div>
        <p className="product-description">{description}</p>
        <button className="product-button">
          加入购物车
        </button>
      </div>
    </div>
  )
}

export default ProductCard