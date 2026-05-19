import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';





const BASE_URL = 'https://ecommerce.routemisr.com/api/v1';


// 1. Forgot Password
export const forgotPassword = createAsyncThunk('auth/forgotPassword', async (email, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/auth/forgotPasswords`, { email });
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

// 2. Verify Reset Code 
export const verifyResetCode = createAsyncThunk('auth/verifyResetCode', async (code, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/auth/verifyResetCode`, { resetCode: code });
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

// 3. Reset Password 
export const resetPassword = createAsyncThunk('auth/resetPassword', async (resetData, { rejectWithValue }) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/auth/resetPassword`, resetData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

// 4. Update User Password (
export const updatePassword = createAsyncThunk('auth/updatePassword', async (passwords, { rejectWithValue }) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/users/changeMyPassword`, passwords, {
      headers: { token: localStorage.getItem('userToken') }
    });
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

// 5. Update User Data 
export const updateUserData = createAsyncThunk('auth/updateUserData', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await axios.put(`${BASE_URL}/users/updateMe/`, userData, {
      headers: { token: localStorage.getItem('userToken') }
    });
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

// --- ال(Login & Signup) ---

export const signupUser = createAsyncThunk('auth/signup', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/auth/signup`, userData);
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

export const loginUser = createAsyncThunk('auth/login', async (userData, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(`${BASE_URL}/auth/signin`, userData);
    if (data.message === 'success') {
      localStorage.setItem('userToken', data.token);
    }
    return data;
  } catch (err) {
    return rejectWithValue(err.response.data.message);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    userToken: localStorage.getItem('userToken') || null,
    isLoading: false,
    error: null,
    status: null, 
  },
  reducers: {
    logout: (state) => {
      state.userToken = null;
      localStorage.removeItem('userToken');
    },
    clearError: (state) => { state.error = null; state.status = null; }
  },
  extraReducers: (builder) => {
    builder
      // Signup & Login
      .addCase(signupUser.pending, (state) => { state.isLoading = true; })
      .addCase(signupUser.fulfilled, (state) => { state.isLoading = false; state.status = 'success'; })
      .addCase(signupUser.rejected, (state, action) => { state.isLoading = false; state.error = action.payload; })
      
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userToken = action.payload.token;
      })

      // Forgot Password 
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => { state.isLoading = true; state.error = null; }
      )
      .addMatcher(
        (action) => action.type.endsWith('/fulfilled'),
        (state) => { state.isLoading = false; state.status = 'success'; }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => { state.isLoading = false; state.error = action.payload; }
      );
  }
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;