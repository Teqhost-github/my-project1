import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">关于我们</h3>
            <ul className="footer-links">
              <li>
                <Link to="/about" className="footer-link">公司简介</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">联系方式</Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">招贤纳士</Link>
              </li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3 className="footer-title">客户服务</h3>
            <ul className="footer-links">
              <li>
                <Link to="/" className="footer-link">购物指南</Link>
              </li>
              <li>
                <Link to="/" className="footer-link">支付方式</Link>
              </li>
              <li>
                <Link to="/" className="footer-link">配送信息</Link>
              </li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3 className="footer-title">联系我们</h3>
            <ul className="footer-links">
              <li>
                <Link to="/contact" className="footer-link">客服电话：400-123-4567</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">邮箱：service@example.com</Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">地址：北京市朝阳区</Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 电商网站 版权所有</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer