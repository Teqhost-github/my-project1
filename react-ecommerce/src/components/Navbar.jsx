import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          电商网站
        </Link>
        
        <button 
          className="navbar-toggle" 
          onClick={toggleMenu}
          aria-label="菜单"
        >
          ☰
        </button>
        
        <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className="navbar-link">首页</Link>
          </li>
          <li>
            <Link to="/category" className="navbar-link">商品分类</Link>
          </li>
          <li>
            <Link to="/about" className="navbar-link">关于我们</Link>
          </li>
          <li>
            <Link to="/contact" className="navbar-link">联系我们</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar