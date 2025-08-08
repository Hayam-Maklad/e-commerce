
import { BrowserRouter,Route,Routes } from 'react-router'
import Default from './layout/Default'
import Login from './pages/Login'
import AddProduct from './pages/AddProduct'

import ProductsDetails from './pages/ProductsDetails'
import ProductsView from './pages/ProductsView'
import Profile from './pages/Profile'
import { ToastContainer } from "react-toastify";


function App() {
 

  return (
    <>
     <BrowserRouter>
     <Routes>
       <Route path='/' element={<Login />} />
    <Route element={<Default />}>
      {/* <Route path='/' element={<ProductsView />} /> */}
      <Route path='/profile' element={<Profile />} />
      <Route path='/products/:id' element={<AddProduct />} />
      <Route path='/products-view' element={<ProductsView />} />
      <Route path='/products-details/:id' element={<ProductsDetails />} /> 
 </Route>
   
     </Routes>
     
     </BrowserRouter>
     <ToastContainer position="top-center" autoClose={2000} />
    </>
  )
}

export default App
