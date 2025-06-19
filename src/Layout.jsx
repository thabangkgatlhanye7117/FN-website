import Header from './components/Header'
import Hero from './components/Hero'
import Events from './components/Events'
import FeaturedProducts from './components/FeatureProducts'
import './index.css'

function Layout() {
  

  return (
    <>
        <body>

            <header>
                <Header/>
            </header>
            <main>
               <Hero/>
               <FeaturedProducts/>
               <Events/>
            </main>
            <footer>

            
            </footer>

        </body>
     
      
    </>
  )
}

export default Layout
