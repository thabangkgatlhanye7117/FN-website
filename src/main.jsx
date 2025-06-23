import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import HomePage from './pages/HomePage'
import About from './pages/About'
import EventsPage from './pages/EventsPage'
import './index.css'
import Layout from './Layout'
import 'remixicon/fonts/remixicon.css'

const router = createBrowserRouter([
      { 
        path: '/', element: <Layout/>,
        children: [
          {index: true, element: <HomePage/>},
          {path: 'about', element: <About/>},
          {path: 'events', element: <EventsPage/>}
        ]
      }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
