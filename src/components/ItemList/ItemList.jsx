import { Row } from 'react-bootstrap';
import Item from '../Item/Item';

const ItemList = ({ products }) => {
  return (
    <Row>
      {products.map(prod => (
        
        <Item key={prod.id} {...prod} />
      ))}
    </Row>
  );
};

export default ItemList;