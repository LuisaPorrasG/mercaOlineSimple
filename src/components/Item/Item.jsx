import { Card, Button, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Item = ({ id, name, price, img }) => {
  return (
   
    <Col sm={12} md={4} className="mb-4">
      <Card className="h-100 text-center shadow-sm">
        <Card.Img variant="top" src={img} style={{ height: '180px', objectFit: 'contain' }} className="p-3" />
        <Card.Body className="d-flex flex-column justify-content-between">
          <Card.Title>{name}</Card.Title>
          <Card.Text className="fw-bold text-primary">${price}</Card.Text>
          {/* botón que redirige al detalle usando el ID único del producto */}
          <Link to={`/item/${id}`}>
            <Button variant="dark" size="sm">Ver detalle</Button>
          </Link>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Item;