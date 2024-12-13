import React, { useState, useEffect } from 'react';
import './App.css';  
import '../src/styles/tailwind.css'; 
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './containers/Home/home';
import Page from './containers/Page/page';
import Service from './containers/Service/service';
import Portfolio from './containers/Portfolio/portfolio';
import Blog from './containers/Blog/blog';
import Shop from './containers/Shop/shop';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000); 
  }, []);

  return (
    <div className="min-h-screen">
      <BrowserRouter>
        {loading ? (
          <Loader
            size={12}  
            margin={4}
            color="#6dbe45"  
            loading={loading} 
            cssOverride={{ backgroundColor: "#f0f0f0" }} 
            speedMultiplier={2} 
            width="auto"
          />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="page" element={<Page />} />
            <Route path="service" element={<Service />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="blog" element={<Blog />} />
            <Route path="shop" element={<Shop />} />
          </Routes>
        )}
      </BrowserRouter>
    </div>
  );
}

export default App;
