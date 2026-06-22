import { Table, Button } from 'react-bootstrap';

const Brief = ({ cart, removeItem, totalPrice }) => {
  return (
    <div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio Unitario</th>
            <th>Subtotal</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(prod => (
            <tr key={prod.id}>
              <td>{prod.name}</td>
              <td>{prod.quantity}</td>
              <td>${prod.price}</td>
              <td>${prod.price * prod.quantity}</td>
              <td>
                {/* Botón para borrar un producto por ID */}
                <Button variant="danger" size="sm" onClick={() => removeItem(prod.id)}>
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <h4 className="text-end mt-3">Total: ${totalPrice}</h4>
    </div>
  );
};

export default Brief;