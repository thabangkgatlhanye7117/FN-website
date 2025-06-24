import {Link} from 'react-router-dom';
import React, { useEffect } from 'react';

const Hero = ()=>{

  const useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01

      document.documentElement.style.setProperty('--vh', `${vh}px`)
    }

    setVh()
    window.addEventListener('resize', setVh())

    return () => window.removeEventListener('resize', setVh)
  }, [])
  return (
    <section className="hero-section">
         <div className="video-container">
             <video     
                src='/fn-video.mp4'
                autoPlay
                muted
                loop
                preload='auto'
                playsInline
                diablePictureInPicture
                controlsList='nodownload nofullscreen noremoteplayback'
                className='hero-video'
             />
            </div>
        <div className="hero-container">
          
           <div className="hero-text">
              <div className="hero-text-track">
                <div className="hero-text-content">
                    <h1>RARE</h1>
                    <h1>TIMELESS</h1>
                    <h1>CLASSICS</h1>
                    <h1>RARE</h1>
                    <h1>TIMELESS</h1>
                    <h1>CLASSICS</h1>
                </div>
              </div>
           </div>
           <p className="hero-description">
                A destination for true fans seeking authentic
                <span className="hero-description-span-1">football jerseys from football's most</span>
                <span  className="hero-description-span-2" >unforgettable moments.</span>
           </p>
           
           
            <Link to='shop'>
                <button className="shop-button">
                  Shop Now!
                </button>
            </Link>
           
        </div>

    </section>
  )
}
export default Hero