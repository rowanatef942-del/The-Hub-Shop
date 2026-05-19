import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// 1. جلب كل المنتجات
export const getProducts = createAsyncThunk('products/getProducts', async () => {
  const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/products');
  return data.data;
});

// 2. الفلترة (حسب الكاتيجوري أو البحث بالـ API)
export const getFilteredProducts = createAsyncThunk(
  'products/getFilteredProducts',
  async (params) => {
    // params هنا ممكن تكون { category: 'id' } أو { keyword: 'iphone' }
    const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/products', { params });
    return data.data;
  }
);

// 3. جلب الكاتيجوريز
export const getCategories = createAsyncThunk('products/getCategories', async () => {
  const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/categories');
  return data.data;
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    allProducts: [],
    allCategories: [],
    isLoading: false,
    error: null
  },
  extraReducers: (builder) => {
    // حالات getProducts
    builder.addCase(getProducts.pending, (state) => { state.isLoading = true; });
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.isLoading = false;
      state.allProducts = action.payload;
    });

    // حالات getCategories
    builder.addCase(getCategories.fulfilled, (state, action) => {
      state.allCategories = action.payload;
    });

    // حالات getFilteredProducts (دي اللي بتشغل البحث والكاتيجوريز المختارة)
    builder.addCase(getFilteredProducts.pending, (state) => { state.isLoading = true; });
    builder.addCase(getFilteredProducts.fulfilled, (state, action) => {
      state.isLoading = false;
      state.allProducts = action.payload; // بنحدث المنتجات باللي طلع في البحث
    });
  }
});

export default productSlice.reducer;