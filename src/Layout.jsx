import Header from './components/Header'
import Hero from './components/Hero'
import Events from './components/Events'
import FeatureProducts from './components/FeatureProducts'
import StoreBanner from './components/StoreBanner'
import './index.css'

function Layout() {
  

  return (
    <>
        <body>

            <header>
                <Header/>
                <StoreBanner/>
            </header>
            <main>
               <Hero/>
               <FeatureProducts/>
               <Events/>
            </main>
            <footer>

            
            </footer>

        </body>
     
      
    </>
  )
}

export default Layout
