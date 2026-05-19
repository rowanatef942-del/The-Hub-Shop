import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { IoMdHeart, IoMdHeartEmpty, IoMdCart, IoMdStar } from "react-icons/io";
import { addToCart, getCart } from '../slices/cartslice';
import { addToWishlist, removeFromWishlist } from '../slices/wishlistSlice';
import Swal from 'sweetalert2';

const FeatureProducts = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { allProducts, isLoading } = useSelector((state) => state.products);
  const { wishlistIds } = useSelector((state) => state.wishlist);
  const { cartItems } = useSelector((state) => state.cart); 
  const { userToken } = useSelector((state) => state.auth);

  const handleAddToCart = async (id) => {
    if (!userToken) {
      Swal.fire({ title: 'Please login', icon: 'warning', confirmButtonColor: '#4f46e5' });
      return;
    }

    const isExist = cartItems?.some(item => item.product.id === id);

    if (isExist) {
      Swal.fire({
        toast: true,
        position: 'top-center',
        icon: 'info',
        title: 'Already in your cart!',
        showConfirmButton: false,
        timer: 2000
      });
      return;
    }

    const res = await dispatch(addToCart(id));
    if (res.meta.requestStatus === 'fulfilled') {
      dispatch(getCart());
      Swal.fire({
        toast: true,
        position: 'top-center',
        icon: 'success',
        title: 'Added to Cart ',
        showConfirmButton: false,
        timer: 1500
      });
    }
  };

  const handleWishlist = async (id, isFav) => {
    if (!userToken) {
      Swal.fire({
         title: 'Please login',
          icon: 'warning',
           confirmButtonColor: '#4f46e5' 
        });
      return;
    }

    if (isFav) {
      await dispatch(removeFromWishlist(id));
      Swal.fire({
        toast: true,
        position: 'top-center',
        icon: 'info',
        title: 'Removed from Wishlist',
        showConfirmButton: false,
        timer: 1500
      });
    } else {
      await dispatch(addToWishlist(id));
      Swal.fire({
        toast: true,
        position: 'top-center',
        icon: 'success',
        title: 'Added to Wishlist',
        showConfirmButton: false,
        timer: 1500
      });
    }
  };

  if (isLoading) return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
  );

  return (
    <section className="py-10 px-4 max-w-7xl mx-auto bg-white">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8 px-1">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-1.5 h-6 md:h-8 bg-indigo-600 rounded-full"></div>
          <h2 className="text-xl md:text-3xl font-black text-slate-800 tracking-tight">
            Featured <span className="text-indigo-600">Collection</span>
          </h2>
        </div>

        <button onClick={() => navigate('/products')} 
          className="text-sm md:text-md font-bold text-slate-400 hover:text-indigo-600 transition-colors"
        >
          View All →
        </button>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {allProducts?.slice(0, 8).map((product) => {
          const isFav = wishlistIds?.includes(product.id);
          
          return (
            <div key={product.id} className="group flex flex-col bg-white border border-slate-100 rounded-2xl md:rounded-3xl p-2.5 md:p-4 
            hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-300">
              
              {/* Wishlist Button & Image */}
              <div className="relative">
                <button onClick={() => handleWishlist(product.id, isFav)}
                  className="absolute top-1.5 right-1.5 z-10 p-1.5 md:p-2 bg-white/90 backdrop-blur-sm 
                  rounded-full shadow-sm hover:scale-110 active:scale-90 transition-all"
                >
                  {isFav ? <IoMdHeart className="text-red-500 text-base md:text-lg" /> : <IoMdHeartEmpty className="text-slate-300 text-base md:text-lg" />}
                </button>

                {/* Product Image */}
                <div className="h-36 sm:h-44 md:h-52 bg-slate-50 rounded-xl md:rounded-2xl overflow-hidden flex items-center justify-center p-3 md:p-4">
                  <img src={product.imageCover} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500" 
                    alt={product.title}
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-3 md:mt-4 space-y-1.5 md:space-y-2 px-0.5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-1 gap-1">
                    <span className="text-[8px] md:text-[9px] font-black text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded uppercase truncate max-w-[60%]">
                      {product.category?.name}
                    </span>

                    <div className="flex items-center gap-0.5 text-slate-500 text-xs md:text-sm shrink-0">
                      <IoMdStar className="text-yellow-400" /> 
                      <span className="font-semibold">{product.ratingsAverage}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-800 text-xs md:text-sm line-clamp-2 group-hover:text-indigo-600 transition-colors h-8 md:h-10">
                    {product.title}
                  </h3>
                </div>

                {/* Price & Action Section */}
                <div className="flex items-center justify-between pt-2 md:pt-3 border-t border-slate-50">
                  <p className="flex items-baseline gap-0.5 min-w-0 flex-wrap">
                    <span className="text-sm md:text-lg font-black text-slate-900 leading-none truncate">
                      {product.price}
                    </span>
                    <span className="text-[10px] md:text-[12px] text-slate-400 font-bold uppercase ml-0.5">EGP</span>
                  </p>

                  <button 
                    onClick={() => handleAddToCart(product.id)}
                    className="bg-slate-900 text-white p-2 md:p-2.5 rounded-lg md:rounded-xl hover:bg-indigo-600 transition-all shadow-md active:scale-95 shrink-0"
                  >
                    <IoMdCart className="text-sm md:text-base" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureProducts;