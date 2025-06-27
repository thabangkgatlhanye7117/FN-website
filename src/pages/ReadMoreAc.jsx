import { Link } from "react-router-dom"
const ReadMoreAc = ()=>{
    return(
        <section className="ac-milan-section">
           <div className="ac-milan-container">

             <div className="ac-milan-image-container">
              <img src="fn-image-1.webp" alt="" className="ac-milan-img" />
             </div>
             <div className="ac-milan-info">
              <h3>AC Milan X Off-White 2025</h3>
              <p>
                "PUMA, AC Milan, and OFF-White unveiled the highly anticipated AC Milan x OFF -White
                2025 kit. More than a fusion of football and fashion, it is a celebration of the transformative
                power of dreams. This exclusive collection channels the spirit of 1963, the year AC Milan 
                secured its first European Cup title, a time when the world was driven by dreams of progress, ignited
                 by MLK's powerful call for social justice and equality."
                </p>
             </div>
               <Link to='shop'>
                    <button className="shop-button">
                      Shop Now!
                    </button>
               </Link>
           </div>
        </section>

    )
}
export default ReadMoreAc