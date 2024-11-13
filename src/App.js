import './App.css';
import '../src/styles/tailwind.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';    
import Home from './containers/Home/home';
import Page from './containers/Page/page';
import Service from './containers/Service/service';
import Portfolio from './containers/Portfolio/portfolio';
import Blog from './containers/Blog/blog';
import Shop from './containers/Shop/shop';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="page" element={<Page />} />
          <Route path="service" element={<Service />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="blog" element={<Blog />} />
          <Route path="shop" element={<Shop />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
