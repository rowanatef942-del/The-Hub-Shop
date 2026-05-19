import { configureStore } from '@reduxjs/toolkit';


import authReducer from '../slices/authSlice';
import productsReducer from '../slices/productSlice';
import cartReducer from '../slices/cartslice';
import wishlistReducer from '../slices/wishlistSlice';
import  orderReducer  from '../slices/orderSlices' ;

import Cart from '../Pages/cart';





export const store = configureStore({
  
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    order: orderReducer,
    

  },
});