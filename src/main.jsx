import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './pages/HomePage'
import About from './pages/About'
import EventsPage from './pages/EventsPage'
import ReadMoreAc from './pages/ReadMoreAc'
import ReadMoreKasi from './pages/ReadMoreKasi'
import ShopPage from './pages/ShopPage'
import EventRegistrationForm from './components/EventRegistrationForm'
import ThankYou from './components/ThankYou'
import './index.css'
import Layout from './Layout'
import 'remixicon/fonts/remixicon.css'

const router = createBrowserRouter([
      { 
        path: '/', element: <Layout/>,
        children: [
          {index: true, element: <HomePage/>},
          {path: 'about', element: <About/>},
          {path: 'events', element: <EventsPage/>},
          {path: 'readMoreAc', element: <ReadMoreAc/>},
          {path: 'readMoreKasi', element: <ReadMoreKasi/>},
          {path: 'shop', element: <ShopPage/>},
          {path: 'event-form', element: <EventRegistrationForm/>},
          {path:'thank-you', element: <ThankYou/> }

        ]
      }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
