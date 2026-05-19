import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const token = localStorage.getItem('userToken');










// 1.  الدفع أونلاين 
export const checkoutSession = createAsyncThunk('orders/checkoutSession', async (
    { cartId, shippingAddress },
    
    { rejectWithValue }) => {
    try {
        const { data } = await axios.post(
            `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:5173`,
            { shippingAddress },
            { headers: { token } }
        );
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

// 2.  الدفع كاش
export const createCashOrder = createAsyncThunk('orders/createCashOrder', async (
    { cartId, shippingAddress }, 


    { rejectWithValue }) => {
    try {
        const { data } = await axios.post(
            `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
            { shippingAddress },
            { headers: { token } }
        );



        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});


export const getUserOrders = createAsyncThunk('orders/getUserOrders', async (userId, { rejectWithValue }) => {
    try {
        const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

const orderSlice = createSlice({
    name: 'orders',
    initialState: {
        allOrders: [],
        isLoading: false,
        error: null,
        sessionUrl: null
    },


    extraReducers: (builder) => {
        builder
            // Checkout 
            .addCase(checkoutSession.pending, (state) =>
                 { state.isLoading = true; })


            .addCase(checkoutSession.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sessionUrl = action.payload.session.url;
                window.location.href = action.payload.session.url; 
            })

            // User Orders
            .addCase(getUserOrders.fulfilled, (state, action) => {
                state.allOrders = action.payload;
            });
    }
});

export default orderSlice.reducer;