import React, {useState} from 'react';

const StoreBanner = () => {
  const [visible, setVisible] = useState(true);

  const whatsappNumber = '27731943943';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order.`;

  if (!visible)return null;

  return(
    <div className="banner-container">
        <button className="close-btn" onClick={()=> setVisible(false)}>
          <i className="ri-close-circle-line"></i>
        </button>
        <h1 className="animated-text">Online Store Under Construction🚧</h1>
        <p className="sub-text">But you can still secure your jersey👇</p>
        <a href={whatsappLink} className="whatsapp-btn" target='_blank' rel='noopener noreferrer'>
          Order via WhatsApp
        </a>
    </div>
  )

}
export default StoreBanner