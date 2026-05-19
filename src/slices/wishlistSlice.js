import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const baseUrl = 'https://ecommerce.routemisr.com/api/v1/wishlist';




// 1. إضافة منتج للمفضلة
export const addToWishlist = createAsyncThunk('wishlist/add', async (productId, { getState, rejectWithValue }) => {
    try {
        const { userToken } = getState().auth;
        const { data } = await axios.post(baseUrl, { productId }, { headers: { token: userToken } });
        return data;
    } catch (err) { return rejectWithValue(err.response.data.message); }
});





// 2. الحصول على المفضلة
export const getWishlist = createAsyncThunk('wishlist/get', async (_, { getState, rejectWithValue }) => {
    try {
        const { userToken } = getState().auth;
        const { data } = await axios.get(baseUrl, { headers: { token: userToken } });
        return data;
    } catch (err) { return rejectWithValue(err.response.data.message); }
});




// 3. حذف منتج
export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (productId, { getState, rejectWithValue }) => {
    try {
        const { userToken } = getState().auth;
        const { data } = await axios.delete(`${baseUrl}/${productId}`, { headers: { token: userToken } });
        return data;
    } catch (err) { return rejectWithValue(err.response.data.message); }
});






const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState: {
         wishlistItems: [],
         isLoading: false,
          wishlistIds: []
 },
   
    






    reducers: {
        clearWishlist: (state) => {
            state.wishlistItems = [];
            state.wishlistIds = [];
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getWishlist.pending, (state) => {
            state.isLoading = true;
        });


        builder.addCase(getWishlist.fulfilled, (state, action) => {
            state.isLoading = false;
            state.wishlistItems = action.payload.data;
            state.wishlistIds = action.payload.data.map(item => item.id);
        });



        builder.addCase(getWishlist.rejected, (state) => {
            state.isLoading = false;
        });


        builder.addCase(addToWishlist.fulfilled, (state, action) => {
            state.wishlistIds = action.payload.data; 
        });


        builder.addCase(removeFromWishlist.fulfilled, (state, action) => {
            if (action.payload.data) {
                  
          state.wishlistItems = state.wishlistItems.filter (
            item => action.payload.data.includes(item.id) )
            }
        });
    }
});

export const { clearWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;