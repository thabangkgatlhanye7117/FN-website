import React, {useState} from 'react';

const StoreBanner = () => {
  const [visible, setVisible] = useState(true);

  const whatsappNumber = '27731943943';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Bumie%20if%20are%20reading%20this%20then%20I%20love%20you`;

  if (!visible)return null;

  return(
    <div className="banner-container">
        <button className="close-btn" onClick={()=> setVisible(false)}>X</button>
        <h1 className="animated-text">Online Store Under Construction🚧</h1>
        <p className="sub-text">But you can still secure your jersey👇</p>
        <a href={whatsappLink} className="whatsapp-btn" target='_blank' rel='noopener noreferrer'>
          Order via WhatsApp
        </a>
    </div>
  )

}
export default StoreBanner