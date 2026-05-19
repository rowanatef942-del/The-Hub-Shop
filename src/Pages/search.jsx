import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import { getProducts } from '../slices/productSlice';
import { IoMdCart, IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { addToCart, getCart } from '../slices/cartslice';
import { addToWishlist, removeFromWishlist } from '../slices/wishlistSlice'; 
import Swal from 'sweetalert2';





const Search = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim().toLowerCase() || "";
  
  const { allProducts, isLoading } = useSelector((state) => state.products);
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlistIds = [] } = useSelector((state) => state.wishlist || {});



  useEffect(() => {
    if (!allProducts || allProducts.length === 0) {
      dispatch(getProducts());
    }
  }, [dispatch, allProducts]);




  const filteredProducts = useMemo(() => {

    const dataArray = Array.isArray(allProducts) ? allProducts : allProducts?.data || [];

    if (!query) return [];


    return dataArray.filter((p) =>
       p.title?.toLowerCase().includes(query));

  }, [allProducts, query]);




  // ---  Add To Cart --- //

  const handleAddToCart = async (productId) => {

    const isExist = cartItems?.some
    (item => item.product.id === productId || item.product === productId);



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


    const res = await dispatch(addToCart(productId));

    if (res.meta.requestStatus === 'fulfilled') {

      dispatch(getCart());

      Swal.fire({
              toast: true,
              position: 'top-center',
              icon: 'success',
              title: 'Added to Cart',
              showConfirmButton: false,
              timer: 1500
            });
    }
  };


  
  const toggleWishlist = async (product) => {
    const id = product._id || product.id;
    const isFav = wishlistIds.includes(id);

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





  if (isLoading) 
    return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600">

      </div>
    </div>
  );






  return (
    <div className="bg-white min-h-screen">
      <div className="bg-slate-50 py-12 border-b border-slate-100">
        <div className="container mx-auto px-4">



          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 uppercase">
            Search: <span className="text-indigo-600 italic">"{query}"

            </span>
          </h1>


          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">
            Found {filteredProducts.length} Results
          </p>
        </div>
      </div>



      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {filteredProducts.length > 0 ? (


          /* Responsive Grid  */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-8 ">

            {filteredProducts.map((item) => {
              const isFav = wishlistIds.includes(item._id || item.id);






       return (

                <div key={item._id} className="group bg-white border border-slate-100 
                rounded-3xl   p-4 hover:shadow-2xl transition-all duration-500  relative  h-full">
                  
                  {/* Image Section */}
                  <div className="relative aspect-[4/5] bg-slate-50 rounded-[1.5rem] overflow-hidden
                   mb-4 flex items-center justify-center p-6">

                    <img src={item.imageCover} alt={item.title}
                     className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />

                    
                    {/*   FAV Icone */}
                    <button 
                      onClick={() => toggleWishlist(item)}
                      className='absolute top-5 right-4 p-3 bg-white/90 backdrop-blur-md 
                  rounded-full shadow-md hover:scale-110 active:scale-90 transition-all' >

                   {isFav ? <IoMdHeart className="text-red-500 text-lg" /> : <IoMdHeartEmpty className="text-slate-300 text-lg" />} 
                    </button>
                  </div>


                  {/* Content Section */}
                  <div className="mt-4 space-y-2 px-1 flex-grow flex flex-col justify-between">

                    <span className="text-[10px] font-black text-indigo-500 uppercase 
                    tracking-widest mb-2 bg-indigo-50 w-fit px-2 py-0.5 rounded">
                      {item.category?.name}
                    </span>


                    <h3 className="font-bold text-slate-800 text-sm md:text-base line-clamp-2 leading-snug mb-4 h-12">
                      {item.title}
                    </h3>
                    
                    {/* Price & Cart */}
                    <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex flex-col">
                        <p className=" text-base font-black text-slate-900  ">
                            {item.price} EGP
                            </p>

                      </div>


                      <button 
                        onClick={() => handleAddToCart(item._id)}
                        className="w-11 h-11 bg-slate-900 text-white rounded-2xl flex items-center
                         justify-center hover:bg-indigo-600 transition-all shadow-lg active:scale-95"
                      >
                        <IoMdCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>


        ) : (

          <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No products found for "{query}"</p>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default Search;