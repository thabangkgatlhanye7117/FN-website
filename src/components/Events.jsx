import React, {useState, useEffect, useRef} from 'react';

const images = [
  /*'/fn-event-1.webp',
  '/fn-event-2.webp',*/
  '/fn-event-3.webp',
  '/fn-event-4.webp',
  '/fn-event-5.webp',
  

];
const Events = ()=>{

  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);
  const slideLength = images.length;

  const nextSlide = ()=>{
      setCurrent((prev)=>(prev + 1) % slideLength)
  };

  const prevSlide = ()=>{
      setCurrent((prev)=>(prev - 1 + slideLength) % slideLength);
  };

  const goToSlide = (index)=>{
      setCurrent(index);
  };

  useEffect(()=>{
    const autoSlide = ()=>{
      timeoutRef.current = setTimeout(nextSlide, 3000);
    };
    autoSlide();
    return ()=> clearTimeout(timeoutRef.current);

  },[current]);

  // Swipe Functionality

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e)=>{
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e)=>{
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = ()=>{
    if (touchStartX.current - touchEndX.current > 50){
      nextSlide();
    }

     if (touchEndX.current - touchStartX.current > 50){
      prevSlide();
    }
  };
 
    return(
      <section className="events-section">
          <div className="events-container">
            <h2 className="events-heading">"Match-Day" Events</h2>
          </div>
          <div
           className="slider-container"
           onTouchStart={handleTouchStart}
           onTouchMove={handleTouchMove}
           onTouchEnd={handleTouchEnd}
          >
              {images.map((img, index)=>(

                  <div
                    key={index}
                    className={`slide ${index === current ?'active' : ''}`}
                  >
                      {index === current && <img loading='lazy' src={img} alt={`Slide ${index}`}/>}

                  </div>

              ))}
              <button className="prev" onClick={prevSlide}>
                  <i className="ri-arrow-left-wide-line"></i>
              </button>
              <button className="next" onClick={nextSlide}>
                  <i className="ri-arrow-right-wide-line"></i>
              </button>
              <div className="dots">
                 {images.map((_, index)=>(
                  <span 
                    key={index}
                    className={`dot ${index === current ? 'active' : ''}`}
                    onClick={()=>goToSlide(index)}
                  
                  />
                 ))}
              </div>

          </div>


      </section>
    )
}
export default Events