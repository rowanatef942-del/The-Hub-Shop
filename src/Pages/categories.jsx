import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCategories } from '../slices/productSlice'; 
import { useNavigate } from 'react-router-dom';

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // سحب الأقسام والمنتجات
  const { allCategories, allProducts, isLoading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  
  const filteredCategories = allCategories?.filter((cat) => {
    const hasProducts = allProducts?.some(product => 
      product.category?._id === cat._id || product.category === cat._id
    );
    
    const excludedNames = ["supermarket", "beauty&health", "baby and toys", "music", "books", "home", "mobile"];
    const isNotExcluded = !excludedNames.includes(cat.name.toLowerCase().trim());
    
    return hasProducts && isNotExcluded;
  });

  const handleCategoryClick = (categoryName) => {
    navigate('/products', { state: { filterName: categoryName } });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-5 h-5 bg-indigo-600 rounded-full animate-ping"></div>
      </div>
    );
  }




  return (

    <div className="bg-white min-h-screen pb-20">
      {/* ---  Header --- */}
      <div className="bg-slate-50 py-16 md:py-24 mb-12 border-b border-slate-100">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl  text-blue-900  font-bold mb-4 ">
            The Shop
          </h1>


          <p className="text-slate-500 font-medium text-lg max-w-xl mx-auto">
            Discover our curated tech collections, where innovation meets elegance.
          </p>
          
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl">
        
       
        <div className="flex items-center justify-between mb-10">
            <h2 className="text-xl md:text-3xl font-bold text-blue-900"> Collections</h2>
            <div className="flex-grow mx-6 h-[1px] bg-slate-100 hidden md:block"></div>
            <span className="text-slate-400 text-sm font-bold">{filteredCategories?.length || 0} Categories</span>
        </div>


        {/* --- responsive Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {filteredCategories && filteredCategories.length > 0 ? (
            filteredCategories.map((cat) => (

   <div  key={cat._id}
                onClick={() =>
                   handleCategoryClick(cat.name)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl bg-slate-100 aspect-[16/10] md:aspect-[16/11]"
              >


                {/* Image Section */}
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />


                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-all duration-500"></div>

              
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-widest mb-2">
                    {cat.name}
                  </h3>
                  <div className="w-0 h-[2px] bg-indigo-500 group-hover:w-16 transition-all duration-500"></div>
                  
                  <button className="mt-4 px-6 py-2 bg-white text-slate-900 text-xs font-bold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-90 group-hover:scale-100">
                    SHOP NOW
                  </button>
                </div>
    </div>
  ))


      ) : (


 <div className="col-span-full py-20 text-center">
  <p className="text-slate-400 font-bold italic">Checking for available collections...</p>
  </div>

 )}

 
  </div>
    </div>
    </div>
  );
};

export default Categories;