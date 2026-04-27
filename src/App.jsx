import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Applayout from './Layout/Applayout'
import ErrorPage from './Components/ErrorPage'
import Home from './pages/Home'
import Vision from './pages/Vision'
import FuturePage from './pages/FuturePage'
import AcademicSolutions from './pages/AcademicSolutins'
import ContactPage from './pages/ContactPage'
import EarlyAccess from './pages/EarlyAccess'
import SmoothScroll from './Components/SmoothScroll'

const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Applayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/vision",
          element: <Vision />
        },
        {
          path: "/tech",
          element: <FuturePage />
        },
        {
          path: "/solutions",
          element: <AcademicSolutions />
        },
        {
          path: "/contact",
          element: <ContactPage />
        },
        {
          path: "/early-access",
          element: <EarlyAccess />
        },

      ]
    }
  ])

  return (
    <SmoothScroll>
      <div>
        <RouterProvider router={router}></RouterProvider>
      </div>
    </SmoothScroll>
  )
}

export default App