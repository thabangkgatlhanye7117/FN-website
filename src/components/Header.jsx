import { useState } from "react"
import {Link} from 'react-router-dom'

const Header = ()=>{
  const [menuVisible, setMenuVisible] = useState(false)

  const toggleMenu = ()=> {
        setMenuVisible(prev => !prev);
      };

  const closeMenu = ()=>{
        setMenuVisible(false);
      };

  const whatsappNumber = '27676599565';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order.`;


  return (
    <header>
    <nav className="nav-section">
        <div className="logo-container">
            <img src="/fn-logo.png" alt="fn-logo" className="fn-logo" />
        </div>
        <div className={`nav-menu ${menuVisible ? 'show-menu': ''}`}>

              
              <ul className="nav-list">
                   <Link to='/'><li className="list-item" onClick={closeMenu}>Home</li></Link>
                   <Link to='shop'><li className="list-item" onClick={closeMenu}>Shop</li></Link>
                   <Link to='about'><li className="list-item"  onClick={closeMenu}>About</li></Link>
                   <Link to='events'><li className="list-item"  onClick={closeMenu}>Events</li></Link>
              </ul>
              <img src="/fn-logo.png" alt="fn-logo" className="fn-logo" />
              <p className="nav-text"> Secure your team's jersey and pull up for an 
                epic 'Match-Day' event.<br/><br/>
                Join the Movement - Order now on Whatsapp!
              </p>

              <a href={whatsappLink} className="whatsapp-btn" target='_blank' rel='noopener noreferrer'>
                  Order via WhatsApp
              </a>
              <p>Follow Us</p>

               <ul className="nav-social-links">

                    <li>
                        <a href="https://www.instagram.com/football_nostalgia_2025?igsh=MXI3d3R6cmNoNDdjcA==" className="nav-social-icon">
                           <i className="ri-instagram-line " ></i>
                        </a>
                    </li>
                    <li>
                       <a href="mailto: footballnostalgia25@gmail.com" className="nav-social-icon">
                          <i className="ri-mail-line "></i>
                       </a>
                    </li>
                    <li>
                      <a href={whatsappLink} className="nav-social-icon"  target='_blank' rel='noopener noreferrer'>
                          <i className="ri-whatsapp-line "></i>
                      </a>
                    </li>

              </ul>
              <div className="close-button" onClick={closeMenu}>
                <i className="ri-close-circle-line"></i>
              </div>

        </div>
        <div className="toggle-button" onClick={toggleMenu}>
             <i className="ri-menu-line"></i>
        </div>
        
    </nav>
    </header>

  )
}
export default Header