import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { verifyResetCode } from '../slices/authSlice';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const VerifyCode = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading } = useSelector((state) => state.auth);

    const formik = useFormik({
        initialValues: { resetCode: '' },
        validationSchema: Yup.object ({

            resetCode: 
            Yup.string()
                .required('Required')
                .matches(/^[0-9]+$/, "Must be only digits"), 
        }),

        
        onSubmit: async (values) => {
            const result = await dispatch(verifyResetCode(values.resetCode));
            
            if (result.payload.status === 'Success') {
                Swal.fire({
                    icon: 'success',
                    title: 'Verified!',
                    text: 'Code is correct, let\'s reset your password.',
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-[2rem] font-sans' }
                });
                navigate('/reset-password');


            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Invalid or expired code',
                    customClass: { popup: 'rounded-[2rem] font-sans' }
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
                        Verify <span className="text-indigo-700">Code</span>
                    </h2>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-4 leading-relaxed">
                        Enter the 6-digit code we sent to your email
                    </p>
                </div>

                <form onSubmit={formik.handleSubmit} className="space-y-10">
                    <div className="relative">
                        
                        <input
                            type="text"
                            name="resetCode"
                            placeholder="000000"
                            className="w-full text-center text-2xl font-semibold tracking-[0.4em] py-4 bg-slate-50
                             border border-slate-200 rounded-2xl outline-none focus:border-blue-900 focus:bg-white focus:ring-8 focus:ring-blue-900/5 transition-all text-blue-950 placeholder:text-slate-200"
                            {...formik.getFieldProps('resetCode')}
                            maxLength="6"
                        />

                        {formik.touched.resetCode && formik.errors.resetCode && (
                            <div className="text-[10px] text-red-500 font-bold mt-4 uppercase tracking-widest italic">
                                {formik.errors.resetCode}
                            </div>
                        )}
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-indigo-900 text-white py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-indigo-700 transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] disabled:bg-slate-300"
                    >
                        {isLoading ? 'Verifying...' : 'Confirm Verification'}
                    </button>
                </form>

                <div className="mt-10 pt-8 border-t border-slate-100">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                        Didn't get the code? 
                        <button className="text-blue-900 ml-2 hover:underline focus:outline-none">
                            Resend Code
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VerifyCode;