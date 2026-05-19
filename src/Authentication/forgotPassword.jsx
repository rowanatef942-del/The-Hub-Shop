import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword } from '../slices/authSlice'; 
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const ForgotPassword = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading } = useSelector((state) => state.auth);

    const formik = useFormik({
        initialValues: {
            email: '',
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email('Invalid email address')
                .required('Email is required'),
        }),
        onSubmit: async (values) => {
            const result = await dispatch(forgotPassword(values.email));
            
            if (result.payload.statusMsg === 'success') {
                Swal.fire({
                    icon: 'success',
                    title: 'Code Sent!',
                    text: 'Please check your email inbox',
                    showConfirmButton: false,
                    timer: 2000,
                    customClass: {
                        popup: 'rounded-[2rem] font-sans',
                    }
                });
                navigate('/verifycode');
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Ops!',
                    text: result.payload || 'This email is not registered',
                    customClass: {
                        popup: 'rounded-[2rem] font-sans',
                    }
                });
            }
        },
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/50 px-4 font-sans">
           
            <div className="max-w-[480px] w-full py-12 md:px-12 px-6 bg-white rounded-[2.5rem]
             border border-slate-200 ring-[12px] ring-white shadow-[0_30px_60px_-15px_rgba(30,58,138,0.1)] text-center">
                
                {/* Header */}
                <div className="mb-10">
                    <h2 className="text-4xl font-bold tracking-tight text-slate-900">
                        Forgot <span className="text-indigo-700">Password?</span>
                    </h2>
                    
                </div>

                {/* Form */}
                <form onSubmit={formik.handleSubmit} className="space-y-6">
                    <div className="space-y-1.5 text-left">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            placeholder="name@example.com"
                            className={`w-full px-5 py-3.5 bg-slate-50 border rounded-xl outline-none transition-all text-sm font-medium ${
                                formik.touched.email && formik.errors.email 
                                ? 'border-red-400 focus:ring-red-50' 
                                : 'border-slate-200 focus:border-blue-900 focus:bg-white focus:ring-4 focus:ring-blue-900/5'
                            }`}
                            {...formik.getFieldProps('email')}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-[10px] text-red-500 font-semibold ml-2 italic">
                                {formik.errors.email}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-indigo-900 text-white py-4 mt-2 rounded-xl font-semibold text-sm tracking-widest 
                        uppercase hover:bg-indigo-700 transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] disabled:bg-slate-300"
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Sending...
                            </span>
                        ) : 'Send Reset Code'}
                    </button>
                </form>

                {/* Back to Login */}
                <div className="mt-10 pt-8 border-t border-slate-100">
                    <Link 
                        to="/login" 
                        className="text-[11px] font-bold text-slate-400 
                        hover:text-blue-900 uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 group"
                    >
                        <span className="transition-transform group-hover:-translate-x-1">←</span> 
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;