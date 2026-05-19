import { createBrowserRouter, createRoutesFromElements, Route, Outlet, RouterProvider } from "react-router"
import { Children, useState } from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";


import NavBar from "./Components/NavBar";

import Home from "./Components/Home";


import productCard from  './Components/featureProducts';



import Products  from "./Pages/products";
import Categories from "./Pages/categories";
import Search from './Pages/search';
import Cart from './Pages/cart';
import Wishlist  from './Pages/wishlist';
import Footer from '../src/Components/Footer';
import  Checkout  from './Pages/checkout' ;





import VerifyCode  from './Authentication/verifyCode' ;
import  SignUp  from "./Authentication/signUp";
import Login  from './Authentication/login' ;
import ResetPassword  from './Authentication/resetPassword' ;
import ForgotPassword  from './Authentication/forgotPassword' ;







const protectedRoute = ({ children }) => {
  if (localStorage.getItem ('userToken')) {
    return children;
  } else {
    return <Navigate to = "/login" />;
  }
};





const LayOut = () => {
  
  return (
    <div>
      <NavBar  />
      <div className="min-h-screen" >
      <Outlet />
      </div>
      
       <Footer />
      
    </div>

  )};







const App = () => {

const router = createBrowserRouter(createRoutesFromElements(
  <Route>
    <Route path ="/"         element = {<LayOut  />} >

    {/* اي حاجة تخص الصفحات */}
    <Route       index                   element = {<Home  />}  />
     <Route    path="/products"       element = {<Products     />}    />
     <Route    path="/categories"   element={<Categories />}     />
      <Route    path="/search"      element={<Search    />}         />
       <Route    path= "/productCard"     element ={<productCard  />}      />
       <Route    path = "/checkout/:cartId"       element = {<Checkout    />}  />
      




 <Route path = "cart"   element = { 
 <protectedRoute>
   <Cart  />
 </protectedRoute>
 } />


 <Route    path="wishlist"       element = {
  < protectedRoute>
     <Wishlist />

  </protectedRoute >

 }  />



    </Route>






{/* اي حاجة خارج الصفحات */}
<Route path = "/signup"   element = {<SignUp/>}  />
<Route path = "/login"   element = {<Login />}  />
<Route path = "/forgotpassword"  element = {<ForgotPassword   />}  />
<Route path = "/resetpassword"  element = {<ResetPassword   />}  />
<Route path = "/verifycode"  element = {<VerifyCode />}  />
</Route>

));





  return (
    <div>
      {/* اللي بيشغل الابلكيشن كله*/}
    <RouterProvider   router={router}  />
    </div>
  )};



  
export default App;