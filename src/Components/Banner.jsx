import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const Banner = () => {
  const navigate = useNavigate();
  const { allProducts } = useSelector((state) => state.products);

  const electronics = allProducts.find(p => p.category?.name === "Electronics");
  const men = allProducts.find(p => p.category?.name === "Men's Fashion");
  const women = allProducts.find(p => p.category?.name === "Women's Fashion");

  const slides = [
    {
      data: electronics,
      title: "TECH REVOLUTION",
      sub: "THE FUTURE IS HERE",
      desc: "Experience cutting-edge technology with our latest smart gadgets.",
      color: "from-blue-900/90"
    },
    {
      data: men,
      title: "MEN'S VIBE",
      sub: "STAY SHARP, STAY BOLD",
      desc: "Define your style with our exclusive premium fashion collection.",
      color: "from-slate-900/90"
    },
    {
      data: women,
      title: "PURE ELEGANCE",
      sub: "STYLE FOR EVERY STORY",
      desc: "Discover the perfect blend of comfort and modern fashion trends.",
      color: "from-rose-900/90"
    }
  ].filter(s => s.data);

  return (
    
    <div className="w-full h-[350px] sm:h-[450px] md:h-[450px] lg:h-[550px] relative rounded-[1.5rem] overflow-hidden shadow-2xl mt-4">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade, Navigation]}
        effect="fade"
        navigation={true} 
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000 }}
        className="h-full w-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-full">
              {/* الصورة */}
              <img 
                src={slide.data.imageCover} 
                className="absolute inset-0 w-full h-full object-cover" 
                alt="" 
              />
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r ${slide.color} via-slate-900/40 to-transparent z-10`}></div>

              {/* content */}
              <div className="relative z-20 h-full flex items-center px-6 sm:px-12 md:px-24">
                <div className="max-w-xl text-white space-y-4 md:space-y-6">
                  <div className="space-y-1">
                    <p className="text-indigo-400 font-black tracking-[0.2em] md:tracking-[0.5em] text-[10px] md:text-sm animate-in fade-in slide-in-from-top duration-700">
                      {slide.sub}
                    </p>
                  

                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-none animate-in fade-in slide-in-from-left duration-1000">
                      {slide.title}
                    </h1>
                  </div>
                  
                  <p className="text-slate-300 text-sm md:text-lg font-medium max-w-md line-clamp-2 md:line-clamp-none animate-in fade-in slide-in-from-left duration-1000 delay-300">
                    {slide.desc}
                  </p>

                  <div className="pt-2 md:pt-4 animate-in fade-in zoom-in duration-1000 delay-500">
                    <button 
                      onClick={() => navigate('/categories')}
                      className="group relative flex items-center gap-3 bg-white 
                      text-black px-6 py-3 md:px-10 md:py-4 rounded-full text-sm md:text-base font-black overflow-hidden hover:text-white transition-all"
                    >
                      <span className="relative z-10">Shop Now</span>
                      <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover:translate-y-0 
                      transition-transform duration-300"></div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>



      <style>
        {`
        .swiper-button-next, .swiper-button-prev { 
          color: blue !important; 
          transform: scale(0.5); 
          display: none;
        }
        @media (min-width: 768px) {
          .swiper-button-next, .swiper-button-prev { display: flex; transform: scale(0.7); }
        }
        .swiper-pagination-bullet { background: rgba(235, 231, 217, 0.94) !important; width: 8px; height: 8px; }
        .swiper-pagination-bullet-active { background: white !important; width: 25px; border-radius: 20px; }
      `}
      </style>
    </div>
  );
};

export default Banner;