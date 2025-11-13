import React from 'react'
import Home from './components/Home/Home/'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Fruits from './components/Fruits/Fruits'
import Rice from './components/Rice/Rice'
import Pulses from './components/Pulses/Pulses'
import AllProducts from './components/AllProducts/AllProducts'
import Layout from './components/Layout/Layout'

const App = () => {


  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path:'/',
          element:<Home />
        },
        {
          path: '/fruits-and-vegetables',
          element: <Fruits />
        },
        {
          path: '/rice-and-flour',
          element: <Rice />
        },
        {
          path: '/pulses',
          element: <Pulses />
        },
        {
          path: '/allproducts',
          element: <AllProducts />
        },]
    },

  ])

  return <RouterProvider router={router} />
}

export default App