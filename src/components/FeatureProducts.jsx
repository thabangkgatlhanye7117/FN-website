const cards = [
  {
    image: '/',
    buttonText: 'National'
  },
  
  {
    image: '/',
    buttonText: 'Local'
  },
    {
    image: '/',
    buttonText: 'International'
  }
];

const FeaturedProducts = ()=>{
   
    return(
      <section className="featured-products-section">
         <div className="featured-products-container">
           <h2 className="featured-products-heading">Featured Products</h2>
           <div className="slider-wrapper">
              <div className="card-slider">
                {cards.map((card, index)=>(

                  <div 
                   className="card  shadow"
                   key={index} 
                   style={{backgroundImage:`url(${card.image})`}}
                   >
                    <button className="card-button">
                      {card.buttonText}
                    </button>

                   </div>

                ))}
              </div>
           </div>
           <div className="collaborations"></div>
         </div>

      
      </section>
    )

}
export default FeaturedProducts