import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../slices/productSlice'; 
import Banner from '../Components/Banner';
import FeatureProducts from '../Components/featureProducts';




const Home = () => {
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  return (
    <div className="bg-white min-h-screen">
      <Banner />
      <div className="container mx-auto px-4">
        
        <FeatureProducts />
       

        
      </div>
    </div>
  );
};

export default Home;