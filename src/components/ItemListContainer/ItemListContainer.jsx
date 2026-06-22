import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { getProducts } from '../../asyncMock';
import ItemList from '../ItemList/ItemList';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  
    getProducts()
      .then(response => setProducts(response))
      .catch(error => console.error("Error al traer productos:", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container>

      <h2 className="my-4 text-center text-secondary">{greeting}</h2>
      
      {loading ? (
        <p className="text-center">Cargando productos...</p>
      ) : (
        <ItemList products={products} />
      )}
    </Container>
  );
};

export default ItemListContainer;