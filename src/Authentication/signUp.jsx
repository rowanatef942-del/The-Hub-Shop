import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from '../slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import { IoMdEye, IoMdEyeOff } from "react-icons/io";



const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const { isLoading, error } = useSelector((state) => state.auth);


  
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    },

    validationSchema: Yup.object({

      name: Yup.string().min(3, ' Please Enter Your Name').required('Required'),
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().min(6, 'Min 6 characters').required('Required'),

      rePassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Required'),

      phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'Invalid  phone number').required('Required'),
    }),

    onSubmit: (values) => {
      dispatch(signupUser(values)).then((res) => {
        if (res.meta.requestStatus === 'fulfilled') {
          navigate('/login');
        }
      });
    },
  });





  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-50/50 py-12 px-4 font-sans">
      
      <div className="max-w-[650px] w-full py-12 md:px-12 px-6 bg-white rounded-[2.5rem] border border-slate-200 ring-[12px] ring-white shadow-[0_30px_60px_-15px_rgba(30,58,138,0.1)]">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            The<span className="text-indigo-700">Hub</span> Account
          </h2>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-3">
            Your Gateway to Premium Fashion & Tech
          </p>
        </div>
        
        {error && (
          <div className="p-4 mb-6 text-[12px] font-bold text-red-600 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2">
            <span>⚠️ {error}</span>
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>

              <input 
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
                type="text" placeholder="" {...formik.getFieldProps('name')}
              />

              {formik.touched.name && formik.errors.name &&
               <p className="text-[10px] text-red-500 font-semibold ml-2 italic">
                {formik.errors.name}
                </p>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>

              <input 
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
                type="tel" placeholder="" {...formik.getFieldProps('phone')}
              />

              {formik.touched.phone && formik.errors.phone &&
               <p className="text-[10px] text-red-500 font-semibold ml-2 italic">{formik.errors.phone}</p>}
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>

            <input 
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
              type="email" placeholder="name@example.com" {...formik.getFieldProps('email')}
            />

            {formik.touched.email && formik.errors.email &&
             <p className="text-[10px] text-red-500 font-semibold ml-2 italic">
              {formik.errors.email}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
              <div className="relative">


                <input 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
                  type={showPass ? "text" : "password"}
                   placeholder="••••••••" {...formik.getFieldProps('password')}
                />


                <button type="button" onClick={() =>
                   setShowPass(!showPass)} 
                   className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-900 transition-colors">
                  {showPass ? <IoMdEyeOff size={20}/> : <IoMdEye size={20}/>}
                </button>
              </div>


              {formik.touched.password && formik.errors.password && 
              <p className="text-[10px] text-red-500 font-semibold ml-2 italic">
                {formik.errors.password}
                </p>}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">Confirm</label>

              <input 
                className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none 
                focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5 transition-all text-sm font-medium" 
                type="password" placeholder="••••••••" 
                {...formik.getFieldProps('rePassword')}
              />


              {formik.touched.rePassword && formik.errors.rePassword &&
               <p className="text-[10px] text-red-500 font-semibold ml-2 italic">
                {formik.errors.rePassword}</p>}
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" disabled={isLoading} 
            className="w-full bg-indigo-900 text-white py-4 rounded-xl font-semibold text-sm tracking-widest uppercase 
            hover:bg-indigo-700 transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] disabled:bg-slate-300 mt-6"
          >
            {isLoading ? 'Creating Your Space...' : 'Register Now'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-400 text-xs font-semibold">
            Already a member? 
            <Link to="/login" className="text-blue-900 ml-2 font-bold hover:underline">Sign In here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;