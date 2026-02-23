import React from 'react'
import ProductCard from '../components/ProductCard'

// 模拟商品数据
const products = [
  {
    id: 1,
    title: '时尚休闲鞋',
    price: 299,
    description: '舒适透气的时尚休闲鞋，适合日常穿着',
    image: 'https://picsum.photos/id/26/400/300'
  },
  {
    id: 2,
    title: '潮流牛仔裤',
    price: 399,
    description: '经典款式的潮流牛仔裤，百搭时尚',
    image: 'https://picsum.photos/id/96/400/300'
  },
  {
    id: 3,
    title: '简约T恤',
    price: 129,
    description: '高品质纯棉简约T恤，舒适透气',
    image: 'https://picsum.photos/id/65/400/300'
  },
  {
    id: 4,
    title: '商务衬衫',
    price: 259,
    description: '精致剪裁的商务衬衫，专业得体',
    image: 'https://picsum.photos/id/42/400/300'
  }
]

const Home = () => {
  return (
    <section className="page">
      <div className="container">
        <h1 className="page-title">精选商品</h1>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Home