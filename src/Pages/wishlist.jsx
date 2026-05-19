
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getWishlist, removeFromWishlist } from '../slices/wishlistSlice'; 
import { addToCart, getCart } from '../slices/cartslice';
import { IoMdCart, IoMdTrash, IoMdHeartDislike } from 'react-icons/io';
import Swal from 'sweetalert2';

const Wishlist = () => {
  const dispatch = useDispatch();
  
  // سحب الداتا وحالة التحميل من الـ Redux Store
  const { wishlistItems, isLoading } = useSelector((state) => state.wishlist);
  const { cartItems } = useSelector((state) => state.cart);
  const { userToken } = useSelector((state) => state.auth);

  // جلب البيانات أول ما الصفحة تفتح لو اليوزر مسجل
  useEffect(() => {
    if (userToken) {
      dispatch(getWishlist());
      dispatch(getCart());
    }
  }, [dispatch, userToken]);

  // دالة الإشعارات السريعة (Toast)
  const showToast = (title, icon) => {
    Swal.fire({
      title,
      icon,
      toast: true,
      position: 'top-center',
      showConfirmButton: false,
      timer: 2000,
      background: '#fff',
    });
  };

  // إضافة منتج للسلة مع حماية التكرار
  const handleAddToCart = async (productId) => {
    const isExist = cartItems?.some(item => item.product.id === productId || item.product === productId);
    if (isExist) {
      showToast('Already in Cart!', 'warning');
      return;
    }

    const res = await dispatch(addToCart(productId));
    if (res.meta.requestStatus === 'fulfilled') {
      dispatch(getCart());
      showToast('Added to Cart', 'success');
    }
  };

  // مسح منتج واحد وتحديث القائمة فوراً
  const handleRemove = async (id) => {
    const res = await dispatch(removeFromWishlist(id));
    if (res.meta.requestStatus === 'fulfilled') {
      dispatch(getWishlist()); 
      showToast('Item Removed', 'info');
    }
  };

  // الدالة المعدلة لحل مشكلة رجوع المنتجات تلقائياً (الـ Clear All الحقيقية)
  const handleClearAll = () => {
    Swal.fire({
      title: 'Clear Wishlist?',
      text: "This will permanently remove all items from your wishlist.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, clear it!',
      cancelButtonText: 'Cancel'

    })

    .then(async (result) => {

      if (result.isConfirmed) {
        
        if (wishlistItems && wishlistItems.length > 0) {
        
          const deletePromises = wishlistItems.map(item => 
            dispatch(removeFromWishlist(item.id)));
          
         
          await Promise.all(deletePromises);
        }
        
      
        dispatch(getWishlist());
        showToast('Wishlist Cleared Completely', 'success');
      }
    });
  };



  if (isLoading) 
    return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
  );





  return (

    <div className="bg-white min-h-screen pb-20 font-sans antialiased">
      {/* Header Section */}
      <div className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-semibold text-slate-900 tracking-tight">Wishlist</h1>
          <p className="text-blue-900 mt-2 font-medium">Home / Wishlist</p>
        </div>
      </div>



      {/*  Container */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {wishlistItems && wishlistItems.length > 0 ? (
          <>

            {/*  Tables */}
            <div className="hidden md:block overflow-hidden rounded-[2rem] border border-slate-100 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-[11px] font-bold uppercase tracking-widest">
                    <th className="p-6">Product</th>
                    <th className="p-6">Price</th>
                    <th className="p-6 text-center">Action</th>
                    <th className="p-6 text-center">Delete</th> 
                  </tr>
                </thead>




                <tbody className="divide-y divide-slate-100">

                  {wishlistItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-all duration-300 group">


                      {/* Product details */}
                      <td className="p-6">
                        <div className="flex items-center gap-4">


                          <div className="w-20 h-24 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 
                          border border-slate-100 group-hover:scale-105 transition-transform duration-300">


                            <img src={item.imageCover} alt="{item.title}" className="w-full h-full object-contain p-2" />
                          </div>


                          {/* details products title */}
                          <h3 className="font-bold text-slate-800 text-sm max-w-[280px] uppercase leading-snug">
                            {item.title}
                            </h3>
                        </div>
                      </td>




                      {/* Price */}
                      <td className="p-6 font-bold text-indigo-700 text-sm">{item.price} EGP</td>




                      {/* Add to Cart Button */}
                      <td className="p-6 text-center">
                        <button 
                          onClick={() => handleAddToCart(item.id)}
                          className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase hover:bg-indigo-600 hover:shadow-lg transition-all duration-300 flex items-center gap-2 mx-auto"
                        >
                          <IoMdCart size={16} /> Add to Cart
                        </button>
                      </td>




                      {/* Delete Icon  */}
                      <td className="p-6 text-center">
                        <button 
                          onClick={() => handleRemove(item.id)} 
                          className="w-10 h-10 inline-flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all duration-300"
                        >
                          <IoMdTrash size={22} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>



           
            <div className="md:hidden space-y-4">

              {wishlistItems.map((item) => (

                <div key={item.id}   className="bg-white border border-slate-100 rounded-3xl p-4 flex flex-col gap-4 shadow-sm">


                  
                  <div className="flex gap-4">

                    <img src={item.imageCover} className="w-24 h-28 object-contain bg-slate-50 rounded-2xl p-2 border border-slate-100" alt="" />
                    <div className="flex flex-col justify-center">
                      <h3 className="font-bold text-slate-800 text-sm line-clamp-2 uppercase leading-tight">{item.title}</h3>
                      <p className="font-black text-indigo-700 text-sm mt-2">{item.price} EGP</p>
                    </div>
                  </div>
                  

                  {/*  add & increase */}
                  <div className="flex gap-2 pt-2 border-t border-slate-50">
                    <button 
                      onClick={() => handleAddToCart(item.id)}
                      className="flex-grow bg-slate-900 text-white py-3 rounded-2xl text-xs font-bold uppercase flex items-center justify-center gap-2 hover:bg-indigo-600 transition-colors"
                    >
                      <IoMdCart size={16} /> Add to Cart
                    </button>
                    <button 
                      onClick={() => handleRemove(item.id)}
                      className="w-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-100 transition-colors"
                    >
                      <IoMdTrash size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>




            {/* Clear All Button  */}
            <div className="mt-10 flex justify-center md:justify-start">
              <button   
                onClick={handleClearAll}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-4 rounded-3xl font-bold hover:bg-red-600 hover:text-white shadow-sm transition-all duration-300" 
              >
                <IoMdTrash size={20} /> Clear All Wishlist
              </button>
            </div>
          </>
        ) : (

          
          /* Empty Wishlist  */
          <div className="text-center py-20 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200 p-8 max-w-md mx-auto">
            <IoMdHeartDislike size={50} className="mx-auto text-slate-300 animate-pulse mb-4" />
            <p className="text-slate-400 font-bold text-lg mb-2">Your wishlist is empty.</p>
            <p className="text-slate-400 text-xs">Explore products and add your favorites here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;