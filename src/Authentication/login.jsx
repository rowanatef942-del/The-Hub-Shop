import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  
  const { isLoading, error } = useSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().min(6, 'Password is too short').required('Required'),
    }),
    onSubmit: (values) => {
      dispatch(loginUser(values)).then((res) => {
        if (res.meta.requestStatus === 'fulfilled') {
          navigate('/');
        }
      });
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50/50 px-4 font-sans">
    
      <div className="max-w-[480px] w-full py-12 md:px-12 px-6 bg-white rounded-[2.5rem] border border-slate-200 ring-[12px] ring-white shadow-[0_30px_60px_-15px_rgba(30,58,138,0.1)]">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            Welcome <span className="text-indigo-700">Back</span>
          </h2>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-3">
            Secure Access to The Hub
          </p>
        </div>
        
        {/* Error Alert */}
        {error && (
          <div className="p-4 mb-6 text-[12px] font-bold text-red-600 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 animate-pulse">
            <span>⚠️ {error}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
            <input 
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
              type="email" 
              placeholder="name@example.com" 
              {...formik.getFieldProps('email')}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-[10px] text-red-500 font-semibold ml-2 italic">{formik.errors.email}</p>
            )}
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center px-1">
               <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Password</label>
               <Link to="/forgotpassword" size="sm"
                className="text-[10px] font-bold text-blue-700 hover:text-slate-900 uppercase tracking-tight transition-colors">
                 Forgot Password?
               </Link>
            </div>


            <div className="relative">
              <input 
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
                type={showPass ? "text" : "password"} 
                placeholder="••••••••" 
                {...formik.getFieldProps('password')}
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-900 transition-colors"
              >
                {showPass ? <IoMdEyeOff size={20}/> : <IoMdEye size={20}/>}
              </button>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-[10px] text-red-500 font-semibold ml-2 italic">{formik.errors.password}</p>
            )}
          </div>
          
          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full bg-indigo-900 text-white py-4 mt-4 rounded-xl font-semibold text-sm tracking-widest
             uppercase hover:bg-indigo-700 transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] disabled:bg-slate-300"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                
              </span>
            ) : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-10 pt-8 border-t border-slate-100 text-center">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-tight">
            Don't have an account? 
            <Link to="/signup" className="text-blue-900 ml-2 font-black hover:underline">
              Join The Hub
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;