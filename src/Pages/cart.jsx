
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCart, updateQuantity, removeItem, clearCart } from '../slices/cartslice';
import { IoMdAdd, IoMdRemove, IoMdTrash, IoMdCart } from "react-icons/io";
import { useNavigate, Link } from 'react-router-dom'; // ضفنا useNavigate هنا
import Swal from 'sweetalert2';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate(); // الفانكشن المسؤولة عن التنقل بين الصفحات
    
    // سحبنا البيانات والـ cartId من الـ Redux Store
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
        })

        .then((result) =>
             { if (result.isConfirmed) dispatch(removeItem(id)); });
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
            })



        .then((result) => {
          if (result.isConfirmed) {
            dispatch(clearCart()); 
            
            Swal.fire({
                title: "cleared",
                text: "Your cart is now empty.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
          };
        });
    };



    if (isLoading) return (
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
    );

    if (numOfCartItems === 0 || !cartItems) return (
        <div className="h-[60vh] flex flex-col justify-center items-center gap-4 text-center px-4 font-sans">
            <IoMdCart size={60} className="text-slate-100 animate-bounce" />
            <h2 className="text-xl font-semibold text-slate-400">Cart is Empty</h2>
        </div>
    );



    
 return (


 <div className="bg-white min-h-screen pb-20 font-sans">

       {/* Header  */}
  <div className="py-16 text-center border-b border-slate-50 bg-[#fcfcfc]">
       <h1 className="text-3xl md:text-5xl font-semibold text-slate-900 ">Shopping Cart</h1>
      <p className=" text-blue-900 mt-3 items-center font-medium">Home / Cart</p>
   </div>



      {/* Header Table */}
   <div className="container mx-auto px-4 max-w-7xl mt-12">
   <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">                
  <div className="lg:col-span-8">



       {/* Tables */}
 <div className="hidden md:grid grid-cols-12 bg-slate-900 text-white py-4 px-6 rounded-t-3xl text-[11px] font-bold uppercase tracking-widest">
   <div className="col-span-5">Products</div>
     <div className="col-span-3 text-center">Quantity</div>
     <div className="col-span-2 text-center">Price</div>
     <div className="col-span-2 text-right px-4">Delete</div>
  </div>




     {/* cart items */}
  <div className="divide-y divide-slate-100 border-x border-b border-slate-100 rounded-b-2xl overflow-hidden shadow-sm">

    {cartItems?.map((item) => (
    <div key={item.product.id} 
    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center
     py-8 px-6 hover:bg-slate-50/80 transition-all duration-300 group">




  {/* products cat*/}
    <div className="col-span-1 md:col-span-5 flex items-center gap-6">
     <div className="w-20 h-20 bg-white border border-slate-100 p-2 rounded-xl flex-shrink-0 group-hover:scale-105 transition-transform">
     <img src={item.product.imageCover} alt="" className="w-full h-full object-contain" />
  </div>
   <div>
    
  <h3 className="font-semibold text-slate-800 text-sm md:text-base uppercase leading-tight">{item.product.title}</h3>
 <p className="text-[9px] text-indigo-500 font-bold mt-1 uppercase tracking-widest">{item.product.category?.name}</p>
 </div>
     </div>




{/*   icrease  & decrease  */}
 <div className="col-span-1 md:col-span-3 flex justify-center">
      <div className="flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-sm 
      group-hover:border-indigo-200 transition-colors">


      <button onClick={() =>
             handleUpdate(item.product.id, item.count - 1)}
              className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors">

            <IoMdRemove size={12}/>
     </button>


 <span className="w-10 text-center font-semibold text-xs">
 {item.count}
 </span>


   <button onClick={() => 
    handleUpdate(item.product.id, item.count + 1)} 
    className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors">
      <IoMdAdd size={12}/>
   </button>

 </div>
 </div>




{/*    price  */}
 <div className="col-span-1 md:col-span-2 text-center">
   <span className="md:hidden text-[9px] font-semibold text-slate-400 block mb-1 uppercase">Price</span>
    <p className="text-md font-bold text-blue-700"> {item.price * item.count} EGP</p>
 </div>






{/*  remove icon  */ }
 <div className="col-span-1 md:col-span-2 text-right px-4">

  <button onClick={() => 
    handleRemove(item.product.id)} 
    className="w-10 h-10 inline-flex items-center justify-center text-red-400 hover:text-red-500 hover:bg-red-60 rounded-full transition-all duration-300">
     <IoMdTrash size={22} />
</button>


 </div>
 </div>

 ))}
  </div>





    {/* clear all products  */}
  <div className="mt-8 flex justify-center md:justify-start">
 <button onClick={handleClearAll}
  className="flex items-center gap-2 bg-red-40 text-red-600 px-5 py-4 rounded-3xl font-bold items-center hover:bg-red-600 hover:text-white shadow-sm transition-all">
 <IoMdTrash size={20} /> Clear All Products
 </button>
 </div>
 </div>








   {/*   summary card    */}
<div className="lg:col-span-4">
                        <div className="bg-white p-8 md:p-10 sticky top-24 rounded-[2rem] border border-slate-300 shadow-sm hover:-translate-y-1 transition-all duration-500 group">
                            <h2 className="text-md font-bold mb-8 text-slate-900 flex justify-between items-center">
                                Order Summary
                                <span className="bg-slate-100 px-2 py-1 rounded text-[13px] group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">{numOfCartItems} Items</span>
                            </h2>
                            
                            <div className="space-y-5 mb-10 text-[12px] font-semibold tracking-wide text-slate-500">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="text-indigo-700">{totalPrice} EGP</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-bold group-hover:translate-x-1 transition-transform inline-block">Free Delivery</span>
                                </div>
                                <div className="pt-6 mt-6 border-t border-dashed border-slate-200 flex justify-between items-center">
                                    <span className="text-sm font-bold text-slate-900 uppercase">Total </span>
                                    <div className="text-right">
                                        <p className="text-3xl font-bold text-slate-900 leading-none group-hover:text-indigo-600 transition-colors"> $ {totalPrice} </p>
                                    </div>
                                </div>
                            </div>

                            {/* التعديل هنا: الفانكشن بتتأكد إن الـ ID موجود قبل ما تنقل لصفحة الشحن */}
                            <button 
                                onClick={() => {
                                    if (cartId) {
                                        navigate(`/checkout/${cartId}`);
                                    } else {
                                        dispatch(getCart()); // لو لسه مسمعش بننادي السلة تاني حمـاية
                                    }
                                }}
                                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xs tracking-widest uppercase hover:bg-indigo-600 hover:shadow-xl transition-all duration-300 active:scale-95"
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