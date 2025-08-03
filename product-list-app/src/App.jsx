import { Routes, Route, BrowserRouter } from 'react-router-dom';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import EditProduct from './pages/EditProduct';
import ProductList2 from './pages/ProductList2';
import Add from './pages/Add'
import Navbar from './components/Navbar';
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/EditProduct/:id" element={<EditProduct />} />
        <Route path='/product-list-2' element={<ProductList2 />} />
        <Route path='/Add' element={<Add />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;
