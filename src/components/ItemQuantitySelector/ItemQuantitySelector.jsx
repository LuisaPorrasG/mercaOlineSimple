import { useState } from 'react';
import { Button } from 'react-bootstrap';
import AddItemButton from '../AddItemButton/AddItemButton';

const ItemQuantitySelector = ({ onAdd }) => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => {
    setQuantity(quantity + 1);
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="mt-3">
      <div className="mb-2">
        <Button variant="outline-dark" onClick={decrement}>-</Button>
        <span className="mx-3 fw-bold">{quantity}</span>
        <Button variant="outline-dark" onClick={increment}>+</Button>
      </div>
      {/* Le pasamos la cantidad actual al botón final */}
      <AddItemButton handleAdd={() => onAdd(quantity)} />
    </div>
  );
};

export default ItemQuantitySelector;