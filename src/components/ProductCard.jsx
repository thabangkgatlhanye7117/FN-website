import React, { useState, useRef} from 'react';

const ProductCard = ({product}) => {
  const [index, setIndex]= useState(0);
  const startX = useRef(null);

  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - startX.current;

    if (deltaX > 50){
      setIndex((i)=>(i === 0 ? product.images.length - 1 : i - 1));
    } else if (deltaX < -50){
      setIndex((i)=>(i === product.images.length - 1 ? 0 : i + 1));
    }
  };

   const whatsappNumber = '27676599565';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order%20.`;

  return(
    <div className="product-card">

        <div className="image-slider" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
              
              <img src={product.images[index]} alt={product.name} className="slider-img" />

              {
                  product.available ? (
                    <div className="badge-available">Available</div>
                  ):(
                    <div className = "badge-sold">Sold</div>
                  
                )
              }

              <div className="dots">
                  {product.images.map((_, i)=>(
                      <span key={i} className= {`dot ${i === index ? 'active' : ''}`}></span>
                  ))}
              </div>

        </div>

        <div className="shop-card-info">
          <h3>{product.name}</h3>
          <p>Size: {product.size}</p>
          <p className="price">{product.price}</p>
          <div className="shop-card-button">
             <a href={whatsappLink}>BUY</a>
          </div>
        </div>
        

    </div>
  );

}
export default ProductCard