import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// 1. إضافة منتج للسلة (اللي كانت ناقصة ومسببة الأيرور)
export const addToCart = createAsyncThunk('cart/addToCart', async (productId, { rejectWithValue }) => {
    try {
        const { data } = await axios.post(
            `https://ecommerce.routemisr.com/api/v1/cart`,
            { productId },
            { headers: { token: localStorage.getItem('userToken') } }
        );
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

// 2. جلب بيانات السلة
export const getCart = createAsyncThunk('cart/getCart', async (_, { rejectWithValue }) => {
    try {
        const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/cart`, {
            headers: { token: localStorage.getItem('userToken') }
        });
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

// 3. تحديث الكمية
export const updateQuantity = createAsyncThunk('cart/updateQuantity', async ({ id, count }, { rejectWithValue }) => {
    try {
        const { data } = await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, { count }, {
            headers: { token: localStorage.getItem('userToken') }
        });
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

// 4. مسح منتج واحد
export const removeItem = createAsyncThunk('cart/removeItem', async (id, { rejectWithValue }) => {
    try {
        const { data } = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
            headers: { token: localStorage.getItem('userToken') }
        });
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

// 5. مسح السلة بالكامل
export const clearCart = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
    try {
        const { data } = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart`, {
            headers: { token: localStorage.getItem('userToken') }
        });
        return data;
    } catch (err) {
        return rejectWithValue(err.response.data.message);
    }
});

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: [], // مصفوفة فاضية عشان حماية الـ map
        totalPrice: 0,
        numOfCartItems: 0,
        cartId: null,  // لحفظ الـ ID عشان الـ Checkout ميبقاش undefined
        isLoading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Add To Cart
            .addCase(addToCart.pending, (state) => { state.isLoading = true; })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.data.products;
                state.totalPrice = action.payload.data.totalCartPrice;
                state.numOfCartItems = action.payload.numOfCartItems;
                state.cartId = action.payload.data._id;
            })
            .addCase(addToCart.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // Get Cart
            .addCase(getCart.pending, (state) => { state.isLoading = true; })
            .addCase(getCart.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.data.products;
                state.totalPrice = action.payload.data.totalCartPrice;
                state.numOfCartItems = action.payload.numOfCartItems;
                state.cartId = action.payload.data._id; 
            })
            .addCase(getCart.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // Update Quantity
            .addCase(updateQuantity.fulfilled, (state, action) => {
                state.cartItems = action.payload.data.products;
                state.totalPrice = action.payload.data.totalCartPrice;
                state.numOfCartItems = action.payload.numOfCartItems;
            })

            // Remove Item
            .addCase(removeItem.fulfilled, (state, action) => {
                state.cartItems = action.payload.data.products;
                state.totalPrice = action.payload.data.totalCartPrice;
                state.numOfCartItems = action.payload.numOfCartItems;
            })

            // Clear Cart
            .addCase(clearCart.fulfilled, (state) => {
                state.cartItems = [];
                state.totalPrice = 0;
                state.numOfCartItems = 0;
                state.cartId = null;
            });
    }
});

// التصدير الافتراضي للـ Reducer عشان الـ Store يشوفه صح
export default cartSlice.reducer;