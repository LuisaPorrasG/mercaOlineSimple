import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import ItemQuantitySelector from '../ItemQuantitySelector/ItemQuantitySelector';

const ItemDetail = ({ id, name, price, img, description }) => {
  const { addItem } = useContext(CartContext);

  const handleOnAdd = (quantity) => {

    const productToAdd = { id, name, price };
    addItem(productToAdd, quantity);
    alert(`Agregaste ${quantity} de ${name} al carrito`);
  };

  return (
    <div className="container mt-4">
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
          <img src={img} alt={name} className="img-fluid rounded" style={{ maxHeight: '300px' }} />
        </div>
        <div className="col-md-6">
          <h2>{name}</h2>
          <p className="text-muted">{description}</p>
          <h4 className="text-primary">${price}</h4>
          <ItemQuantitySelector onAdd={handleOnAdd} />
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;