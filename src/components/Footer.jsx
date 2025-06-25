import {Link} from 'react-router-dom'
const Footer = ()=>{

  const whatsappNumber = '27676599565';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order.`;
  return(
    <div className="footer">
       <h3 className="footer-header">QUICK LINKS</h3>
       <ul className="footer-links">
         <Link to='/'><li className="footer-link"><a>HOME</a></li></Link> 
         <Link to='about'><li className="footer-link"><a>ABOUT</a></li></Link>
          <Link to='shop'><li className="footer-link"><a>SHOP</a></li></Link>
          <Link to='events'><li className="footer-link"><a>EVENTS</a></li></Link>
       </ul>

       <ul className="social-links">

            <li className="social-link">
                <a href="https://www.instagram.com/football_nostalgia_2025?igsh=MXI3d3R6cmNoNDdjcA==" className="social-link">
                   <i className="ri-instagram-line"></i>
                </a>
            </li>
            <li className="social-link">
                <a href="mailto: footballnostalgia25@gmail.com" className="social-link">
                   <i className="ri-mail-line"></i>
                </a>
            </li>
            <li className="social-link">
                <a href={whatsappLink} className="social-link"  target='_blank' rel='noopener noreferrer'>
                   <i className="ri-whatsapp-line"></i>
                </a>
            </li>

       </ul>
       <p> &copy; 2025 Football Nostalgia. All Rights</p>
       <p> POWERED BY <a href='https://bullasoft.vercel.app' className='bullasoft-link'>BULLASOFT.</a></p>

    </div>
  )
}
export default Footer