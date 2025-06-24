import {Link} from 'react-router-dom'
const cards = [
  {
    image: '/fn-kasi-1.webp',
    buttonText: 'Collabs'
  },
  
  {
    image: '/fn-sundowns.webp',
    buttonText: 'Local'
  },
    {
    image: '/fn-classic.webp',
    buttonText: 'Classics'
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
                    <Link to='shop'>
                    <button className="card-button">
                      {card.buttonText}
                    </button>
                    </Link>

                   </div>

                ))}
              </div>
           </div>
           <div className="milan-collab">
                <div className="collab-content">
                    <p>
                        AC Milan X Off-White
                    </p>
                     <Link to='readMoreAc'><button className="read-more">Read More</button></Link>
                </div>
           </div>
            <div className="kasi-flavor-collab">
                <div className="collab-content">
                    <p>
                      Kasi Flavour X Bafana 1992
                    </p>
                    <Link to='readMoreKasi'><button className="read-more">Read More</button></Link>
                </div>
           </div>
         </div>

      
      </section>
    )

}
export default FeaturedProducts