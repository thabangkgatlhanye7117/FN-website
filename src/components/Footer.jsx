const Footer = ()=>{
  return(
    <div className="footer">
       <h3 className="footer-header">QUICK LINKS</h3>
       <ul className="footer-links">
          <li className="footer-link"><a>HOME</a></li>
          <li className="footer-link"><a>ABOUT</a></li>
          <li className="footer-link"><a>SHOP</a></li>
          <li className="footer-link"><a>EVENTS</a></li>
       </ul>

       <ul className="social-links">

            <li className="social-link">
                <a href="" className="social-link">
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