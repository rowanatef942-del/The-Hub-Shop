import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { getProducts } from '../slices/productSlice';
import { addToCart, getCart } from '../slices/cartslice';
import { addToWishlist, removeFromWishlist, getWishlist } from '../slices/wishlistSlice';
import { IoIosOptions, IoMdCart, IoMdHeart, IoMdHeartEmpty } from 'react-icons/io';
import Swal from 'sweetalert2';



const Products = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  
  const { allProducts, isLoading } = useSelector((state) => state.products);
  const { userToken } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlistIds } = useSelector((state) => state.wishlist);
  
  const [filter, setFilter] = useState("");
  const [sortType, setSortType] = useState("Newest Arrivals");




  useEffect(() => {
    dispatch(getProducts());
    if (userToken) {
      dispatch(getCart());
      dispatch(getWishlist());
    }
    if (location.state?.filterName) {
      setFilter(location.state.filterName);
    }
  }, [dispatch, userToken, location.state]);


  const showToast = (title, icon) => {
    Swal.fire({
      title,
      icon,
      toast: true,
      position: 'top-center',
      showConfirmButton: false,
      timer: 2000,
      background: '#fff',
      color: '#000',
    });
  };

  const handleWishlist = async (productId) => {
    if (!userToken) {
      Swal.fire({
         title: 'Wait!',
          text: 'Please login first',
           icon: 'info'
     });
      return;
    }



    const isFav = wishlistIds?.includes(productId);
    if (isFav) {
      await dispatch(removeFromWishlist(productId));
      showToast('Removed from Wishlist', 'info');
    } else {
      await dispatch(addToWishlist(productId));
      showToast('Added to Wishlist ', 'success');
    }
  };

  const handleAddToCart = async (productId) => {
    if (!userToken) {
      Swal.fire({ 
        
        title: 'Wait!',
        
        text: 'Please login first',

         icon: 'info'
        
  });
      return;
    }



    const isExist = cartItems?.some(item => item.product.id === productId);

    if (isExist) {
      showToast('Already in Cart!', 'warning');
      return;
    }


    const res = await dispatch(addToCart(productId));
    if (res.meta.requestStatus === 'fulfilled') {
      dispatch(getCart());
      showToast('Added to Cart ', 'success'); 
    }
  };

  const displayedProducts = [...allProducts]
    .filter(p => {
      if (filter === "") return true;
      return p.category?.name === filter || p.subcategory?.some(sub => sub.name === filter);
    })
    .sort((a, b) => {
      if (sortType === "Newest Arrivals") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortType === "Price: Low to High") return a.price - b.price;
      if (sortType === "Price: High to Low") return b.price - a.price;
      return 0;
    })


 if (isLoading) 
  return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
  );



  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          
          <aside className="w-full lg:w-1/4">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 lg:sticky lg:top-24 shadow-sm">
              <h3 className="font-black text-slate-800 mb-6 flex items-center gap-2 tracking-tighter">
                <IoIosOptions /> Filters
              </h3>


              <div className="space-y-4">
                <h4 className="font-bold text-xs text-slate-400 uppercase tracking-widest">Categories</h4>
                
                <div className="flex flex-row lg:flex-col flex-wrap gap-2">


                  {["All", "Electronics", "Men's Fashion", "Women's Fashion"].map((cat) => (


                    <button 
                      key={cat}
                      onClick={() => setFilter(cat === "All" ? "" : cat)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        (filter === cat || (cat === "All" && filter === "")) 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-100'
                      }`}
                    >
                      {cat}
                    </button>


                  ))}

                  
                </div>
              </div>
            </div>
          </aside>


          {/* Main Content */}
          <main className="w-full lg:w-3/4">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
              <p className="text-slate-500 font-medium text-sm">
                Showing <span className="text-indigo-600 font-bold">{displayedProducts.length}</span> results
              </p>


              <select 
                value={sortType} 
                onChange={(e) => setSortType(e.target.value)}
                className="w-full sm:w-auto bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold outline-none"
              >


                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>


              </select>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => <div key={i} className="h-80 bg-slate-100 animate-pulse rounded-3xl"></div>)}
              </div>

            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedProducts.map((product) => {
                  const isFavorite = wishlistIds?.includes(product.id);

                  
                  return (
                    <div key={product.id} className="group bg-white border border-slate-100 rounded-3xl p-4
                     hover:shadow-2xl transition-all relative">

                      <button 
                        onClick={() => handleWishlist(product.id)}
                        className="absolute top-6 right-6 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:scale-110 transition-all active:scale-90"
                      >
                        {isFavorite ? <IoMdHeart className="text-red-500 text-xl" /> : 
                        <IoMdHeartEmpty className="text-slate-400 text-xl" />}
                      </button>



                      <div className="relative h-48 bg-slate-50 rounded-2xl mb-4 overflow-hidden">
                        <img src={product.imageCover} alt=""
                         className="w-full h-full object-contain p-4 group-hover:scale-110 transition-all" />
                      </div>
                      


                      <div className="px-1">
                        <span className="text-[10px] font-black text-indigo-600 uppercase italic">{product.category?.name}</span>
                        <h4 className="font-bold text-slate-800 line-clamp-1 text-sm">{product.title}</h4>
                        <div className="flex justify-between items-center pt-3">
                          <p className="text-base font-black text-slate-900">{product.price} EGP</p>


                          <button 
                            onClick={() => handleAddToCart(product.id)} 
                            className="bg-slate-900 text-white p-3 rounded-2xl hover:bg-indigo-600 transition-all active:scale-90"
                          >
                            <IoMdCart size={20} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;