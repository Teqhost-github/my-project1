import React from 'react'

const Contact = () => {
  return (
    <section className="page">
      <div className="container">
        <h1 className="page-title">联系我们</h1>
        
        <div className="contact-content">
          <div className="contact-info">
            <h2>联系方式</h2>
            <ul className="contact-details">
              <li>
                <strong>客服电话：</strong>
                <span>400-123-4567</span>
              </li>
              <li>
                <strong>邮箱：</strong>
                <span>service@example.com</span>
              </li>
              <li>
                <strong>地址：</strong>
                <span>北京市朝阳区建国路88号</span>
              </li>
              <li>
                <strong>工作时间：</strong>
                <span>周一至周日 9:00-22:00</span>
              </li>
            </ul>
            
            <div className="map-container">
              <h3>公司位置</h3>
              <div className="map">
                <img 
                  src="https://picsum.photos/600/400?random=9" 
                  alt="公司位置" 
                  className="map-image"
                />
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <h2>发送消息</h2>
            <form>
              <div className="form-group">
                <label htmlFor="name">姓名</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">邮箱</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">主题</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">消息</label>
                <textarea 
                  id="message" 
                  name="message" 
                  className="form-textarea"
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit" className="form-button">
                发送消息
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact