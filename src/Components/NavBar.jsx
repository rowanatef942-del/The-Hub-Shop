import { IoMdClose, IoIosSearch, IoMdHeartEmpty, IoMdCart, IoMdPerson, IoMdLogOut } from "react-icons/io";
import { FaBars } from "react-icons/fa6";
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice'; 





const Links = [
    { id: 1, page: "Home", path: "/" },
    { id: 2, page: "Shop", path: "/categories" },
    { id: 3, page: "Products", path: "/products" },
];



const NavBar = () => {
  const { numOfCartItems = 0 } = useSelector((state) => state.cart);
  const { wishlistIds = [] } = useSelector((state) => state.wishlist || {});
  const { userToken } = useSelector((state) => state.auth);
  


  // State 
  const [searchTerm, setSearchTerm] = useState("");
  const [openBar, setOpenBar] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setOpenBar(false);
  }, [navigate]);

  // Search  
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${searchTerm.trim()}`);
      setSearchTerm(""); 
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setOpenBar(false); 
    navigate('/login');
  };

  return (
    <nav className="w-full bg-white sticky top-0 z-[100] border-b border-slate-100 shadow-sm">
      <div className="container mx-auto px-4 lg:px-10 h-[70px] flex items-center justify-between">
        
        {/* --- Logo  */}
        <div className="flex items-center">
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              THE<span className="text-indigo-600">HUB</span>
            </h1>
          </Link>
        </div>

        {/* --- Desktop Links --- */}
        <ul className="hidden lg:flex items-center gap-8">
          {Links.map((link) => (
            <li key={link.id}>
              <NavLink 
                to={link.path} 
                className={({isActive}) =>
                   `relative pb-1 text-sm font-bold tracking-wide transition-all group
                 ${isActive ? "text-indigo-600" : "text-slate-500 hover:text-indigo-600"}`}
              >



                {link.page}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
              </NavLink>



            </li>
          ))}
        </ul>





        {/* --- Search Bar --- */}
        <form onSubmit={handleSearch} className="hidden md:flex relative w-full max-w-[240px]">

          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200/60 rounded-full py-2 px-10 text-[13px] outline-none focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50 transition-all"
          />

          <IoIosSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        </form>

        {/* --- (تظهر  على الشاشات الكبيرة lg) --- */}
        <div className="hidden lg:flex items-center gap-1 sm:gap-3">
          
          <Link to="/wishlist" className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors group">
            <IoMdHeartEmpty size={26} />
            <span className="absolute top-1.5 right-1 bg-indigo-600 text-[10px] text-white min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full border-2 border-white font-bold transform translate-x-1/2 -translate-y-1/4">
              {wishlistIds.length || 0}
            </span>
          </Link>



          <Link to="/cart" className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors group">
            <IoMdCart size={26} />
            <span className="absolute top-1.5 right-1 bg-red-500 text-[10px] text-white min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full border-2 border-white font-bold transform translate-x-1/2 -translate-y-1/4">
              {numOfCartItems || 0}
            </span>
          </Link>



          <div className="relative group ml-1 py-4 flex items-center">
            <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-indigo-600 group-hover:text-white transition-all cursor-pointer border border-slate-100 shadow-sm">
              <IoMdPerson size={20} />
            </div>



            <div className="absolute right-0 top-[60px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0 z-[110]">
              <div className="w-44 bg-white border border-slate-100 shadow-xl rounded-xl py-2 overflow-hidden ring-1 ring-black/5">
                {userToken ? (

                  <>
                    <div className="block px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer">
                      My Account
                    </div>


                    <button 
                      onClick={handleLogout} 
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 border-t border-slate-50"
                    >
                      <IoMdLogOut size={16} /> Logout
                    </button>

                  </>



                ) : (
                  <div className="p-2 space-y-1">
                    <Link to="/login" className="block py-2 text-center text-sm font-bold text-indigo-600 bg-indigo-50 rounded-lg">Login</Link>
                    <Link to="/signup" className="block py-2 text-center text-sm font-bold bg-indigo-600 text-white rounded-lg shadow-sm">Sign Up</Link>
                  </div>


                )}
              </div>
            </div>
          </div>
        </div>








        {/* --- Mobile Menu  */}
        <div className="lg:hidden flex items-center">
          <button className="p-1.5 text-slate-700 hover:bg-slate-50 rounded-lg" onClick={() => setOpenBar(true)}>
            <FaBars size={22} />
          </button>
        </div>

      </div>



 -
      <div className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[120] lg:hidden transition-opacity duration-300
        ${openBar ? "opacity-100" : "opacity-0 pointer-events-none"}`}

         onClick={() => setOpenBar(false)}>


        <div className={`absolute right-0 top-0 w-72 h-full bg-white p-8 border-l border-slate-100 shadow-2xl transition-transform duration-300 
          ${openBar ? "translate-x-0" : "translate-x-full"}`} 
          onClick={e => e.stopPropagation()}>


          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-black">THE<span className="text-indigo-600">HUB</span></span>
            <IoMdClose size={26} className="cursor-pointer text-slate-400 hover:text-red-500 transition-colors" 
              onClick={() => setOpenBar(false)} 
            />
          </div>

          {/* روابط التنقل العادية للموبايل */}
          <ul className="space-y-5 pb-6 border-b border-slate-100">
            {Links.map(link => (
              <li key={link.id} onClick={() => setOpenBar(false)}>
                <Link to={link.path} className="block text-base font-bold text-slate-800 hover:text-indigo-600 transition-colors">
                  {link.page}
                </Link>
              </li>
            ))}
          </ul>




        
          <div className="mt-6 space-y-5">

            <Link to="/wishlist" onClick={() => setOpenBar(false)} 
            className="flex items-center justify-between text-base font-bold text-slate-800 hover:text-indigo-600 transition-colors">
              <span>Wishlist</span>

              <span className="bg-indigo-50 text-indigo-600 text-xs px-2.5 py-0.5 rounded-full font-black">
                {wishlistIds.length || 0}
              </span>

            </Link>



            <Link to="/cart" onClick={() => setOpenBar(false)} 
            className="flex items-center justify-between text-base font-bold text-slate-800 hover:text-indigo-600 transition-colors">
              <span>Shopping Cart</span>


              <span className="bg-red-50 text-red-500 text-xs px-2.5 py-0.5 rounded-full font-black">
                {numOfCartItems || 0}
              </span>
            </Link>




            {/* حالة الحساب بناءً على تسجيل الدخول */}
            <div className="pt-4 border-t border-slate-50 space-y-4">
              {userToken ? (
                <>

                  <Link to="/account" onClick={() => setOpenBar(false)} 
                  className="block text-base font-bold text-slate-700 hover:text-indigo-600 transition-colors">
                    My Account
                  </Link>


                  <button 
                    onClick={handleLogout}
                    className="w-full text-left text-base font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1"
                  >
                    Logout
                  </button>


                </>


              ) : (


                <div className="flex flex-col gap-2.5 pt-2">

                  <Link to="/login" onClick={() => setOpenBar(false)}
                   className="block w-full py-2.5 text-center text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl transition-all">
                    Login
                  </Link>



                  <Link to="/signup" onClick={() => setOpenBar(false)}
                   className="block w-full py-2.5 text-center text-sm font-bold bg-indigo-600 text-white rounded-xl shadow-sm transition-all">
                    Sign Up
                  </Link>

                  
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default NavBar;