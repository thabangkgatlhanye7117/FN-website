import Header from './components/Header'
import Hero from './components/Hero'
import Events from './components/Events'
import FeatureProducts from './components/FeatureProducts'
import StoreBanner from './components/StoreBanner'
import Footer from './components/Footer'
import './index.css'

function Layout() {
  

  return (
    <>
        <body>

            <header>
                <Header/>
            </header>
            <main>
               <StoreBanner/>
               <Hero/>
               <FeatureProducts/>
               <Events/>
            </main>
            <footer>
                <Footer/>
            </footer>

        </body>
     
      
    </>
  )
}

export default Layout
