import {Link} from 'react-router-dom'
const Footer = ()=>{
  return(
    <div className="footer">
       <h3 className="footer-header">QUICK LINKS</h3>
       <ul className="footer-links">
         <Link to='/'><li className="footer-link"><a>HOME</a></li></Link> 
         <Link to='about'><li className="footer-link"><a>ABOUT</a></li></Link>
          <Link><li className="footer-link"><a>SHOP</a></li></Link>
          <Link to='events'><li className="footer-link"><a>EVENTS</a></li></Link>
       </ul>

       <ul className="social-links">

            <li className="social-link">
                <a href="https://www.instagram.com/football_nostalgia_2025?igsh=MXI3d3R6cmNoNDdjcA==" className="social-link">
                   <i className="ri-instagram-line"></i>
                </a>
            </li>
            <li className="social-link">
                <a href="" className="social-link">
                   <i className="ri-twitter-x-line"></i>
                </a>
            </li>
            <li className="social-link">
                <a href="" className="social-link">
                   <i className="ri-whatsapp-line"></i>
                </a>
            </li>

       </ul>
       <p> &copy; 2025 Football Nostalgia. All Rights</p>
       <p> POWERED BY BULLASOFT.</p>

    </div>
  )
}
export default Footer