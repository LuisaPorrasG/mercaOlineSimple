import { Button } from 'react-bootstrap';

const AddItemButton = ({ handleAdd }) => {
  return (
    <Button variant="success" onClick={handleAdd}>
      Agregar al carrito
    </Button>
  );
};

export default AddItemButton;