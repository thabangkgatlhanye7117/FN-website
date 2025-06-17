import Header from './components/Header'
import Hero from './components/Hero'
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
            </main>
            <footer>

            
            </footer>

        </body>
     
      
    </>
  )
}

export default Layout
