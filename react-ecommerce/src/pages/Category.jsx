import React from 'react'

const Category = () => {
  // 模拟分类数据
const categories = [
  {
    id: 1,
    name: '服装',
    image: 'https://picsum.photos/400/300?random=5',
    description: '各种时尚服装，包括T恤、衬衫、外套等'
  },
  {
    id: 2,
    name: '鞋靴',
    image: 'https://picsum.photos/400/300?random=6',
    description: '舒适时尚的鞋靴，包括休闲鞋、运动鞋、靴子等'
  },
  {
    id: 3,
    name: '配饰',
    image: 'https://picsum.photos/400/300?random=7',
    description: '各种时尚配饰，包括帽子、围巾、包包等'
  },
  {
    id: 4,
    name: '电子产品',
    image: 'https://picsum.photos/400/300?random=8',
    description: '各种电子产品，包括手机、电脑、耳机等'
  }
]

  return (
    <section className="page">
      <div className="container">
        <h1 className="page-title">商品分类</h1>
        <div className="product-grid">
          {categories.map(category => (
            <div key={category.id} className="product-card">
              <img 
                src={category.image} 
                alt={category.name} 
                className="product-image"
              />
              <div className="product-info">
                <h3 className="product-title">{category.name}</h3>
                <p className="product-description">{category.description}</p>
                <button className="product-button">
                  查看商品
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Category