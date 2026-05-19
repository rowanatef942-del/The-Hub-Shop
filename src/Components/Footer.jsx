
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaCcVisa, FaCcMastercard, FaCcPaypal, FaPaperPlane } from 'react-icons/fa';



const Footer = () => {
  
  return (
    <footer className="bg-[#0f172a] text-slate-400 pt-16 pb-6 border-t border-slate-800/50">
      <div className="container mx-auto px-6 lg:px-20">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* 1. Brand Section - Center on Mobile */}
          <div className="space-y-6 text-center sm:text-left">
            <h2 className="text-3xl font-black text-white tracking-tighter">
              THE<span className="text-indigo-500">HUB</span>
            </h2>
            <p className="text-sm leading-relaxed max-w-xs mx-auto sm:mx-0">
              Your premier destination for the latest tech innovations. We provide quality gadgets with a seamless shopping experience.
            </p>
            <div className="flex justify-center sm:justify-start gap-5 text-xl">
              <SocialIcon icon={<FaFacebook />} />
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaLinkedin />} />
            </div>
          </div>

          {/* 2. Links Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-1/2 h-0.5 bg-indigo-500 rounded-full"></span>
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              <FooterLink to="/" label="Home" />
              <FooterLink to="/products" label="All Products" />
              <FooterLink to="/categories" label="Categories" />
              <FooterLink to="/wishlist" label="My Wishlist" />
            </ul>
          </div>

          {/* 3. Support Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Customer Care
              <span className="absolute -bottom-1 left-0 w-1/2 h-0.5 bg-indigo-500 rounded-full"></span>
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              <li className="hover:text-white cursor-pointer transition-colors duration-300">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors duration-300">Terms & Conditions</li>
              <li className="hover:text-white cursor-pointer transition-colors duration-300">Shipping & Returns</li>
              <li className="hover:text-white cursor-pointer transition-colors duration-300">Help Center</li>
            </ul>
          </div>

          {/* 4. Newsletter Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-white font-bold text-lg mb-6">Stay Connected</h3>
            <p className="text-sm mb-5">Subscribe for exclusive offers and tech news.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-slate-800/50 border border-slate-700 rounded-2xl px-5 py-3 w-full focus:ring-2 focus:ring-indigo-500/50 outline-none text-sm text-white transition-all placeholder:text-slate-500" 
              />
              <button className="absolute right-2 top-1.5 bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-xl transition-all shadow-lg active:scale-95">
                <FaPaperPlane size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-[13px] text-slate-500">
              © 2026 <span className="text-slate-300 font-bold">The HUB</span>. Designed with precision for tech enthusiasts.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600 font-black">Secure Payments</span>
            <div className="flex gap-4 text-2xl text-slate-600">
              <FaCcVisa className="hover:text-[#1a1f71] transition-colors cursor-help" title="Visa" />
              <FaCcMastercard className="hover:text-[#eb001b] transition-colors cursor-help" title="Mastercard" />
              <FaCcPaypal className="hover:text-[#003087] transition-colors cursor-help" title="Paypal" />
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

// مكونات فرعية لتقليل تكرار الكود
const FooterLink = ({ to, label }) => (
  <li>
    <Link to={to} className="hover:text-white transition-colors duration-300 flex items-center justify-center sm:justify-start gap-2">
      <span className="w-1 h-1 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
      {label}
    </Link>
  </li>
);

const SocialIcon = ({ icon }) => (
  <div className="w-10 h-10 bg-slate-800/40 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:text-white cursor-pointer transition-all duration-300 hover:-translate-y-1 shadow-md">
    {icon}
  </div>
);

export default Footer;