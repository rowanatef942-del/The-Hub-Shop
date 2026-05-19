import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCart, updateQuantity, removeItem, clearCart } from '../slices/cartslice';
import { IoMdAdd, IoMdRemove, IoMdTrash, IoMdCart } from "react-icons/io";
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const { cartItems, totalPrice, isLoading, numOfCartItems, cartId } = useSelector((state) => state.cart);

    useEffect(() => { 
        dispatch(getCart()); 
    }, [dispatch]);

    const handleUpdate = (id, count) => { 
        if (count >= 1) dispatch(updateQuantity({ id, count })); 
    };

    const handleRemove = (id) => {
        Swal.fire({
            title: "Remove item?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: '#4f46e5',
            cancelButtonColor: '#ef4444',
            confirmButtonText: "Remove",
        }).then((result) => { 
            if (result.isConfirmed) dispatch(removeItem(id)); 
        });
    };

    const handleClearAll = () => {
        Swal.fire({
            title: 'Clear Cart?',
            text: "Are you sure you want to remove all items?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#4f46e5',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Yes, clear it!'
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(clearCart()); 
                Swal.fire({
                    title: "cleared",
                    text: "Your cart is now empty.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        });
    };

    if (isLoading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
    );

    if (numOfCartItems === 0 || !cartItems || cartItems.length === 0) return (
        <div className="h-[60vh] flex flex-col justify-center items-center gap-4 text-center px-4 font-sans">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center shadow-sm">
                <IoMdCart size={40} className="text-slate-400 animate-pulse" />
            </div>
            <h2 className="text-xl font-semibold text-slate-700">Your cart is empty</h2>
            <p className="text-sm text-slate-400 max-w-xs">Looks like you haven't added anything to your cart yet.</p>
            
        </div>
    );

    return (
        <div className="bg-slate-50/50 min-h-screen pb-20 font-sans">
            {/* Header */}
            <div className="py-10 md:py-16 text-center border-b border-slate-100 bg-white">
                <h1 className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight">Shopping Cart</h1>
                <p className="text-sm text-slate-500 mt-2 font-medium">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link> / <span className="text-indigo-600">Cart</span>
                </p>
            </div>

            {/*  Content Container */}
            <div className="container mx-auto px-4 max-w-7xl mt-8 md:mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    
                    {/*  Items List */}
                    <div className="lg:col-span-8">
                        {/* Header Table  */}
                        <div className="hidden md:grid grid-cols-12 bg-slate-900 text-white py-4 px-6 rounded-t-2xl text-[11px] font-bold uppercase tracking-widest">
                            <div className="col-span-5">Products</div>
                            <div className="col-span-3 text-center">Quantity</div>
                            <div className="col-span-2 text-center">Price</div>
                            <div className="col-span-2 text-right pr-4">Delete</div>
                        </div>

                        {/* Cart Items Container */}
                        <div className="bg-white md:divide-y md:divide-slate-100 md:border-x md:border-b md:border-slate-100 md:rounded-b-2xl overflow-hidden md:shadow-sm space-y-4 md:space-y-0">
                            {cartItems?.map((item) => (
                                <div 
                                    key={item.product.id} 
                                    className="flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-6 items-center py-5 px-5 md:py-8 md:px-6 bg-white border border-slate-100 md:border-none rounded-2xl md:rounded-none shadow-sm md:shadow-none hover:bg-slate-50/50 transition-all duration-300 group"
                                >
                                    {/* 1. Product Info */}
                                    <div className="w-full md:col-span-5 flex items-center gap-4 md:gap-6">
                                        <div className="w-20 h-20 bg-white border border-slate-100 p-2 rounded-xl flex-shrink-0 group-hover:scale-105 transition-transform flex items-center justify-center">
                                            <img src={item.product.imageCover} alt={item.product.title} className="max-w-full max-h-full object-contain" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-slate-800 text-sm md:text-base truncate group-hover:text-indigo-600 transition-colors">
                                                {item.product.title}
                                            </h3>
                                            <p className="text-[10px] text-indigo-500 font-bold mt-1 uppercase tracking-wider">
                                                {item.product.category?.name}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Mobile  */}
                                    <div className="w-full h-[1px] bg-slate-100 md:hidden my-1"></div>

                                    
                                    <div className="w-full md:w-auto md:contents flex items-center justify-between gap-2">
                                        
                                        {/* 2. Quantity  */}
                                        <div className="md:col-span-3 flex md:justify-center">
                                            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-full p-0.5 shadow-sm group-hover:border-slate-300 transition-colors">
                                                <button 
                                                    onClick={() => handleUpdate(item.product.id, item.count - 1)}
                                                    className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-red-500 rounded-full hover:bg-white transition-all"
                                                >
                                                    <IoMdRemove size={14}/>
                                                </button>
                                                <span className="w-8 text-center font-bold text-slate-700 text-xs">
                                                    {item.count}
                                                </span>
                                                <button 
                                                    onClick={() => handleUpdate(item.product.id, item.count + 1)} 
                                                    className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-indigo-600 rounded-full hover:bg-white transition-all"
                                                >
                                                    <IoMdAdd size={14}/>
                                                </button>
                                            </div>
                                        </div>

                                        {/* 3. Price */}
                                        <div className="md:col-span-2 text-center flex flex-col md:block items-end">
                                            <span className="md:hidden text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Total</span>
                                            <p className="text-sm md:text-base font-bold text-indigo-700"> 
                                                {item.price * item.count} <span className="text-xs font-semibold text-indigo-700">EGP</span>
                                            </p>
                                        </div>

                                        {/* 4. Delete Button */}
                                        <div className="md:col-span-2 text-right md:pr-4">
                                            <button 
                                                onClick={() => handleRemove(item.product.id)} 
                                                className="w-9 h-9 inline-flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200"
                                            >
                                                <IoMdTrash size={20} />
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Clear All Button */}
                        <div className="mt-6 flex justify-center md:justify-start px-2 md:px-0">
                            <button 
                                onClick={handleClearAll}
                                className="w-full md:w-auto flex items-center justify-center gap-2 bg-red-50 text-red-600 px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-red-600 hover:text-white shadow-sm transition-all duration-200"
                            >
                                <IoMdTrash size={18} /> Clear All Products
                            </button>
                        </div>
                    </div>

                    {/*  Order Summary Card */}
                    <div className="lg:col-span-4 mt-4 lg:mt-0">
                        <div className="bg-white p-6 md:p-8 sticky top-6 rounded-3xl border border-indigo-200 shadow-sm group ">
                            <h2 className="text-base font-bold mb-6 text-slate-900 flex justify-between items-center">
                                Order Summary
                                <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-medium group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                    {numOfCartItems} Items
                                </span>
                            </h2>
                            
                            <div className="space-y-4 mb-6 text-xs font-semibold text-indigo-700">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="text-indigo-700 font-bold">{totalPrice} EGP</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-bold">Free Delivery</span>
                                </div>
                                <div className="pt-4 mt-4 border-t border-dashed border-slate-200 flex justify-between items-center">
                                    <span className="text-sm font-bold text-slate-900 uppercase">Total</span>
                                    <p className="text-2xl font-demibold text-indigo-700 tracking-tight group-hover:text-indigo-600 transition-colors">
                                        {totalPrice} <span className="text-xs font-bold">EGP</span>
                                    </p>
                                </div>
                            </div>

                            <button 
                                onClick={() => {
                                    if (cartId) {
                                        navigate(`/checkout/${cartId}`);
                                    } else {
                                        dispatch(getCart());
                                    }
                                }}
                                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-xs tracking-
                                 uppercase hover:bg-indigo-600 hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Cart;