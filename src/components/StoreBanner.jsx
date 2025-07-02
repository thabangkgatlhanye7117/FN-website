import React, {useState} from 'react';
import { Link } from 'react-router-dom'

const StoreBanner = () => {
  const [visible, setVisible] = useState(true);

  

  if (!visible)return null;

  return(
    <div className="banner-container">
        <button className="close-btn" onClick={()=> setVisible(false)}>
          <i className="ri-close-circle-line"></i>
        </button>
        <div className="store-banner-img-container">
            <img src="match-day-2.png" alt="banner-img" loading='lazy' className='store-banner-img'/>
        </div>
        <div className="store-banner-info">
          
           <Link to='event-form'>
                <a href='' className="register-btn" >
                  Register for Event.
                </a>
            </Link>
        </div>
    </div>
  )

}
export default StoreBanner