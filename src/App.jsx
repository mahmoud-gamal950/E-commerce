import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Products from './components/Products/Products'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Brands from './components/Brands/Brands'
import Carts from './components/Carts/Carts'
import NotFound from './components/NotFound/NotFound'
import Footer from './components/Footer/Footer'
import UserContextProvider from './Context/UserContext'
import ProtectedRouters from './components/ProtectedRouters/ProtectedRouters'
import ProductDetails from './components/ProductDetails/ProductDetails'
import CartContextProvider from './Context/cartContext'
import { Toaster } from 'react-hot-toast'
import Checkout from './components/Checkout/Checkout'   
import Allorders from './components/Allorders/Allorders'


function App() {
  let routers = createBrowserRouter([
        {path:'' , element:<Layout/> , children:[ 
      {index:true , element:<ProtectedRouters><Products/></ProtectedRouters>}, 
          {path:'login' , element:<Login/>},
          {path:'register' , element:<Register/>}, 
          {path:'brands' , element:<ProtectedRouters><Brands/></ProtectedRouters>}, 
          {path:'carts' , element:<ProtectedRouters><Carts/></ProtectedRouters>}, 
          {path:'productDetails/:id' , element:<ProtectedRouters><ProductDetails/></ProtectedRouters>},
          {path:'checkout/:cartId' , element:<ProtectedRouters><Checkout/></ProtectedRouters>},
          {path:'allorders' , element:<ProtectedRouters><Allorders/></ProtectedRouters>},

          {path:'*' , element:<NotFound/>}
          ]} 
          ])

  return (
    <>
    <CartContextProvider>
    <UserContextProvider>
    <RouterProvider router = {routers}></RouterProvider>
    <Toaster />       
    </UserContextProvider>
    </CartContextProvider>
      <Footer />

    </>
  )
}

export default App
