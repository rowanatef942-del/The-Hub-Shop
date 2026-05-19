
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { resetPassword } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { IoMdEye, IoMdEyeOff } from "react-icons/io";




const ResetPassword = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading } = useSelector((state) => state.auth);
    const [showPass, setShowPass] = useState(false);

    const formik = useFormik({
        initialValues: {
            email: '',
            newPassword: ''
        },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email').required('Email is required'),
            newPassword: Yup.string()
                .min(6, 'Password must be at least 6 characters')
                .required('New password is required'),
        }),
        onSubmit: async (values) => {
            const result = await dispatch(resetPassword(values));
            
            // الـ API بتاع Route بيحتاج "email" و "newPassword"
            if (result.payload.token) {
                Swal.fire({
                    icon: 'success',
                    title: 'Password Updated!',
                    text: 'Your password has been reset successfully. Please login with your new password.',
                    confirmButtonColor: '#000'
                });
                navigate('/login');
            } else {
                Swal.fire('Error', result.payload || 'Try again later', 'error');
            }
        },
    });

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-white px-4 font-sans">
            <div className="max-w-md w-full text-center">
                {/* Header */}
                <h2 className="text-3xl font-black uppercase tracking-tighter italic mb-2">
                    Secure <span className="text-indigo-600">Account</span>
                </h2>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.2em] mb-12">
                    Create a new strong password for your account.
                </p>

                <form onSubmit={formik.handleSubmit} className="space-y-8 text-left">
                    {/* Email Input */}
                    <div className="relative">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Account Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="example@mail.com"
                            className="w-full pb-2 mt-1 border-b border-slate-200 outline-none focus:border-indigo-600 transition-all text-sm font-semibold tracking-wide bg-transparent"
                            {...formik.getFieldProps('email')}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-[9px] text-red-500 font-bold mt-1 uppercase">{formik.errors.email}</p>
                        )}
                    </div>

                    {/* New Password Input */}
                    <div className="relative">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                        <div className="relative flex items-center">
                            <input
                                type={showPass ? "text" : "password"}
                                name="newPassword"
                                placeholder="••••••••"
                                className="w-full pb-2 mt-1 border-b border-slate-200 outline-none focus:border-indigo-600 transition-all text-sm font-semibold tracking-wide bg-transparent"
                                {...formik.getFieldProps('newPassword')}
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-0 text-slate-400 hover:text-indigo-600 transition-colors"
                            >
                                {showPass ? <IoMdEyeOff size={18}/> : <IoMdEye size={18}/>}
                            </button>
                        </div>
                        {formik.touched.newPassword && formik.errors.newPassword && (
                            <p className="text-[9px] text-red-500 font-bold mt-1 uppercase">{formik.errors.newPassword}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.3em] uppercase hover:bg-indigo-600 transition-all shadow-xl active:scale-95 disabled:bg-slate-200"
                    >
                        {isLoading ? 'Updating...' : 'Reset Password'}
                    </button>
                </form>

                <div className="mt-10 border-t border-slate-50 pt-6">
                    <p className="text-[9px] text-slate-300 font-medium uppercase tracking-[0.2em]">
                        After resetting, you will be redirected to the login page.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;