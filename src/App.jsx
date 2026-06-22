import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import NavBar from './components/NavBar/NavBar';
import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';
import Checkout from './components/Checkout/Checkout';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />
        <Routes>
          {/* Ruta del catálogo principal */}
          <Route path="/" element={<ItemListContainer greeting="¡Bienvenidos a TienditaOnline!" />} />
          {/* Ruta del detalle de un producto por ID */}
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          {/* Ruta del carrito de compras */}
          <Route path="/cart" element={<Checkout />} />
          {/* Ruta por si escriben cualquier otra cosa en la URL */}
          <Route path="*" element={<h2 className="text-center mt-5">404 - No Encontrado</h2>} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;