import Header from './components/Header'
import Footer from './components/Footer'
import {Outlet} from 'react-router-dom'
import ScrollTop from './components/ScrollTop'
import './index.css'

function Layout() {
  

  return (
    <>
        
            <ScrollTop/>
            
                <Header/>
            
                <Outlet/>
            
                <Footer/>
            

        
     
      
    </>
  )
}

export default Layout
