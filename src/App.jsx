import './index.css'
import NavBar from './components/NavBar.jsx'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { Toaster } from 'react-hot-toast';
import Footer from './components/Footer.jsx';
import { useAppContext } from './context/AppContext.jsx';
import Login from './components/Login.jsx';
import AllProducts from './pages/AllProducts.jsx';
import ProductCategory from './pages/ProductCategory.jsx';
import ProductsDetails from './pages/ProductsDetails.jsx';
import Cart from './pages/Cart.jsx';
import AddAddress from './pages/AddAddress.jsx';
import Orders from './pages/Orders.jsx';
import SellerLogin from './components/seller/SellerLogin.jsx';
import SellerLayout from './pages/seller/SellerLayout.jsx';
import AddProduct from './pages/seller/AddProduct.jsx';
import ProductList from './pages/seller/ProductList.jsx';
import Order from './pages/seller/Order.jsx';
import Loading from './components/Loading.jsx';


function App() {
  const isSellerPath = useLocation().pathname.includes("seller")
  const { showUserLogin, isseller } = useAppContext()
  return (
    <div className='bg-white text-default min-h-screen text-gray-700'>
      {isSellerPath ? null : <NavBar />}
      {showUserLogin ? <Login /> : null}

      <Toaster />

      <div className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<AllProducts />} />
          <Route path='/products/:category' element={<ProductCategory />} />
          <Route path='/products/:category/:id' element={<ProductsDetails />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/add-address' element={<AddAddress />} />
          <Route path='/my-orders' element={<Orders />} />
          <Route path='/loader' element={<Loading />} />

          <Route path='/seller' element={isseller ? <SellerLayout /> : <SellerLogin />}>
            <Route index element={isseller?<AddProduct/>:null}/>
            <Route path='product-list' element={<ProductList/>}/>
            <Route path='orders' element={<Order/>}/>
          </Route>
        </Routes>
      </div>
      {!isSellerPath && <Footer />}

    </div>
  )
}

export default App