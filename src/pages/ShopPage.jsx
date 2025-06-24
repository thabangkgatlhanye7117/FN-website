

const ShopPage = () => {
  

  const whatsappNumber = '27731943943';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order.`;

  return(
    <section className="shop-section">
    <div className="shop-image-container">
     <img src="/fn-hero-1.jpg" alt="" className="shop-image" />
    </div>
    <div className="shop-text">
       <h2>UNDER CONSTRUCTION..</h2>
       <button className="buy-button">
         <a href={whatsappLink} target='_blank' rel='noopener noreferrer'>BUY VIA WHATSAPP!</a>
       </button>

    </div>
    </section>
  );
};

export default ShopPage;