import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import Brief from '../Brief/Brief';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const { cart, removeItem, totalPrice, clearCart } = useContext(CartContext);

  // Si no hay productos en el carrito, mostramos un aviso simple
  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Tu carrito está vacío 🛒</h3>
        <Link to="/" className="btn btn-primary mt-3">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tu Carrito de Compras</h2>
      
      <Brief cart={cart} removeItem={removeItem} totalPrice={totalPrice} />
      
      <div className="d-flex justify-content-between mt-4">
        <Button variant="outline-danger" onClick={clearCart}>Vaciar Carrito</Button>
        <Button variant="success" onClick={() => {
          alert('¡Gracias por simular tu compra!');
          clearCart(); // Limpiamos el carrito al terminar
        }}>
          Finalizar Compra
        </Button>
      </div>
    </div>
  );
};

export default Checkout;