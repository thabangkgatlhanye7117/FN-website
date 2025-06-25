const About = ()=>{


   
  const whatsappNumber = '27676599565';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hey%20there%20I'm%20interested%20in%20placing%20an%20order.`;

  return(
    <section className="about-section">
       <div className="about-container">
          <div className="about-image-container">
             <img src="/fn-international.jpg" alt="football-nostalgia" className="about-image" />
          </div>
          <div className="fn-about">
             <h4>About</h4>
             <h1 className="fn-overview">
              Explore rare, iconic football jerseys from past and present eras.
              Celebrate the beautiful game's history with timeless classics, curated
              events, and nostalgic match-day memories worldwide.
             </h1>
             <p>
              Football Nostalgia is your gateway to reliving football's golden moments.
              We specialize in sourcing rare, retro jerseys that honor legendary players
              and unforgettable matches. From exclusive match-day experiences to handpicked 
              collections, we bring fans closer to the heart of football history. Whether 
              you're a lifelong supporter or a new enthusiast, our passion ensures every shirt
              tells a story worth remembering.
             </p>
             <h4>Reach out to find out more.</h4>
             <button className="about-btn">
               
               <a href={whatsappLink} target='_blank' rel='noopener noreferrer'>WhatsApp Us</a>
               
             </button>
          </div>
       </div>
    </section>
  )
}
export default About