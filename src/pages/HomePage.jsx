import Hero from '../components/Hero'
import Events from '../components/Events'
import FeatureProducts from '../components/FeatureProducts'
import StoreBanner from '../components/StoreBanner'

const HomePage = ()=>{

  return(

            <main>
               {/* Store banner*/}
               <Hero/>
               <FeatureProducts/>
               <Events/>
            </main>
  )
  
}
export default HomePage