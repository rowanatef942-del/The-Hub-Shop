import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { checkoutSession, createCashOrder } from '../slices/orderSlices';
import { IoMdMap, IoMdPhonePortrait, IoMdPerson, IoMdCard, IoMdCash } from "react-icons/io";
import Swal from 'sweetalert2';

const Checkout = () => {
    const { cartId } = useParams();
    const dispatch = useDispatch();
    
  
    const { isLoading } = useSelector((state) => state.orders || { isLoading: false });

    //     بيانات الشحن
    const [shippingAddress, setShippingAddress] = useState({
        name: '',
        city: '',
        phone: '',
        details: ''
    });


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setShippingAddress(prev => ({ ...prev, [name]: value }));
    };


    //-- form valid
    const isFormValid = () => {
        return shippingAddress.name.trim() && 
               shippingAddress.city.trim() && 
               shippingAddress.phone.trim() && 
               shippingAddress.details.trim();
    };



    // payment type
    const handlePlaceOrder = async (paymentType) => {
        if (!isFormValid()) {
            Swal.fire({
                icon: 'warning',
                title: 'Incomplete Fields',
                text: 'Please fill in all information before submitting your order.',
                confirmButtonColor: '#0f172a'
            });
            return;
        }

        // تحضير البيانات ـ 
        const orderPayload = {
            cartId,
            shippingAddress: {
                details: `Recipient Name: ${shippingAddress.name} | Address: ${shippingAddress.details}`,
                phone: shippingAddress.phone,
                city: shippingAddress.city
            }
        };

        if (paymentType === 'cash') {
            // كاش عند الاستلام
            const res = await dispatch(createCashOrder(orderPayload));
            if (res.meta.requestStatus === 'fulfilled') {
                Swal.fire({ 
                    icon: 'success', 
                    title: 'Order Completed!', 
                    text: 'Your cash order has been registered successfully.', 
                    showConfirmButton: false, 
                    timer: 2000 
                });


            } else {
                Swal.fire({ 
                    icon: 'error',
                     title: 'Error',
                      text: res.payload || 'Failed to place cash order.' 
            });
            }


        } else {


            // الدفع الفيزا 
            const currentUrl = window.location.origin; 
            
            const onlinePayload = {
                cartId,
                url: `${currentUrl}/allorders`, 
                shippingAddress: orderPayload.shippingAddress
            };

            const res = await dispatch(checkoutSession(onlinePayload));
            
            if (res.meta.requestStatus === 'fulfilled' && res.payload?.session?.url) {
                window.location.href = res.payload.session.url; 

            } else {
                Swal.fire({ 
                    icon: 'error', 
                    title: 'Payment Gateway Error', 
                    text: 'Unable to initialize online payment session. Please try again.' 
                });
            }
        }
    };



    if (isLoading)
     return (
        <div className="flex justify-center items-center min-h-screen bg-slate-50">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-800  "></div>
        </div>
    );



    return (
        <div className="bg-slate-50 min-h-screen py-10 sm:py-16 md:py-24 font-sans ">
            <div className="container mx-auto px-4 max-w-xl ">
                
                {/* cart */}
                <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl p-6 sm:p-10 md:p-12
                 transition-all duration-300   ">
                    
                    {/* header  */}
                    <div className="text-center mb-10">
                        <span className="text-[10px] bg-slate-100  text-indigo-600  font-extrabold
                         uppercase tracking-widest px-3 py-1 rounded-full">
                            Secure Checkout
                        </span>


                        <h1 className="text-2xl sm:text-3xl font-bold   text-black-900  mt-3 ">
                            Shipping Details
                        </h1>
                        
                        <p className="text-slate-400 mt-2 text-xs sm:text-sm font-medium">
                            Please provide your delivery information to complete the check.
                        </p>
                    </div>

                    {/* form */}
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        
                        {/*  Full Name */}
                        <div>
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 ml-1">
                                <IoMdPerson size={14} className="text-slate-400"/> Full Name
                            </label>


                     <input type="text"  name="name"    value={shippingAddress.name}  onChange={handleInputChange}  placeholder="Your full name"
                     className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-semibold text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white hover:border-slate-300 transition-all duration-300"
                     />
                </div>

                        {/*  City */}
                        <div>
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 ml-1">
                                <IoMdMap size={14} className="text-slate-400"/> City
                            </label>


                        <input   type="text"    name="city"   value={shippingAddress.city}  onChange={handleInputChange}
                         placeholder="e.g. Cairo, Giza"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-semibold text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white hover:border-slate-300 transition-all duration-300"
                          />
                        </div>

                        {/*  Phone Number */}
                        <div>
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 ml-1">
                                <IoMdPhonePortrait size={14} className="text-slate-400"/> Phone Number
                            </label>
                            <input 
                                type="tel" 
                                name="phone" 
                                value={shippingAddress.phone} 
                                onChange={handleInputChange}
                                placeholder="e.g. 01xxxxxxxxx"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-semibold text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white hover:border-slate-300 transition-all duration-300"
                            />
                        </div>




                        {/* Detailed Address */}
                        <div>
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 ml-1">
                                <IoMdMap size={14} className="text-slate-400"/> Detailed Address
                            </label>
                            <textarea 
                                name="details" 
                                value={shippingAddress.details} 
                                onChange={handleInputChange} 
                                rows="3"
                                placeholder="Street name, Building number, Apartment..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-sm font-semibold text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white hover:border-slate-300 transition-all duration-300 resize-none"
                            ></textarea>
                        </div>



                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">

                            {/* btn cach  */}
                            <button 
                                onClick={() => handlePlaceOrder('cash')} 
                                type="button"
                                className="w-full sm:w-1/2 flex items-center justify-center gap-2 border-2 border-indigo-700 
                                text-indigo-700 py-4 rounded-xl font-bold text-xs tracking-widest
                                 uppercase hover:bg-indigo-600 hover:text-white transition-all duration-300 active:scale-95"
                            >
                                <IoMdCash size={16}/> Cash Order
                            </button>



                            {/* btn visa*/}
                            <button 
                                onClick={() => handlePlaceOrder('online')} 
                                type="button"
                                className="w-full sm:w-1/2 flex items-center justify-center gap-2 bg-indigo-950
                                 text-white py-4 rounded-xl font-bold text-xs tracking-widest 
                                 uppercase hover:bg-indigo-600 hover:shadow-xl 
                                  transition-all duration-300 active:scale-95"
                            >
                                <IoMdCard size={16}/> Pay via Visa
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default Checkout;