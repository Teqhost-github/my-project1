import React from 'react'

const About = () => {
  return (
    <section className="page">
      <div className="container">
        <h1 className="page-title">关于我们</h1>
        
        <div className="about-content">
          <div className="about-section">
            <h2>公司简介</h2>
            <p>我们是一家专注于电子商务的公司，致力于为消费者提供高品质的商品和优质的购物体验。成立于2020年，经过多年的发展，我们已经成为行业内的知名品牌。</p>
            <p>我们的使命是通过科技创新，让购物变得更加简单、便捷和愉悦。我们相信，优质的产品和服务是企业发展的基石，因此我们始终坚持以客户为中心，不断提升产品质量和服务水平。</p>
          </div>
          
          <div className="about-section">
            <h2>发展历程</h2>
            <ul className="timeline">
              <li>
                <span className="year">2020年</span>
                <span className="event">公司成立，开始运营电子商务平台</span>
              </li>
              <li>
                <span className="year">2021年</span>
                <span className="event">平台用户突破10万，成为行业新秀</span>
              </li>
              <li>
                <span className="year">2022年</span>
                <span className="event">获得A轮融资，扩大业务规模</span>
              </li>
              <li>
                <span className="year">2023年</span>
                <span className="event">推出自有品牌，进一步提升竞争力</span>
              </li>
              <li>
                <span className="year">2024年</span>
                <span className="event">平台用户突破100万，成为行业领先品牌</span>
              </li>
            </ul>
          </div>
          
          <div className="about-section">
            <h2>企业文化</h2>
            <div className="culture-grid">
              <div className="culture-item">
                <h3>客户至上</h3>
                <p>我们始终将客户的需求放在首位，努力为客户提供最优质的产品和服务。</p>
              </div>
              <div className="culture-item">
                <h3>创新精神</h3>
                <p>我们鼓励创新，不断探索新的商业模式和技术，以保持行业领先地位。</p>
              </div>
              <div className="culture-item">
                <h3>诚信经营</h3>
                <p>我们坚持诚信经营，遵守商业道德，赢得客户和合作伙伴的信任。</p>
              </div>
              <div className="culture-item">
                <h3>团队合作</h3>
                <p>我们注重团队合作，相信集体的力量大于个人，共同实现企业目标。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About