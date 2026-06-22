// 1. Array de productos del Mercado (Frutas)
const products = [
  { 
    id: '1', 
    name: 'Manzanas Rojas', 
    price: 2500, 
    img: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS7RcDdMPHnb3WIZti4y7E6BZTnn-SzfJLA1GFwkQaHwAEneMCncSi59JnGGAu8dkz-M0s0SPLdYjCXL2C_8VyDv2-3jAWjL6qHcyhXkYaOhrS8f05AFBw26A', 
    description: 'Manzanas rojas Chilenas. Precio por kilogramo.' 
  },
  { 
    id: '2', 
    name: 'Bananos', 
    price: 600, 
    img: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRyc8ip4n1Pgxo80SLJIEUthh5Hs_A-aYvwveiU6NkmDX7qN0JXFYRpu6iNVOUtbKB3mzBBZk_lbg48RrtSlyLCqF9IU8vUP6AKXzqr3GDwmtKxLkKwc3dhFA', 
    description: 'Bananos Gros Michel' 
  },
  { 
    id: '3', 
    name: 'Fresas', 
    price: 3000, 
    img: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSjSLAiNBycYnTrEvgPAgxHuWb6l60xF9nE0Dmiik8iPJVjum4aM8FtOCCVsNMy6aruMLYyPwFTjklHAvI7GlZdMeAFUKiXjmb--vgwVi3IiqctU4fHWpukmw', 
    description: 'Fresas traidas directamente de la Sabana de Bogtá. Precio por bandeja de 500g.' 
  }
];

// 2. Función para obtener TODAS las frutas (la usa ItemListContainer)
export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500); 
  });
};

// 3. Función para obtener UNA SOLA fruta por ID (la usa ItemDetailContainer)
export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(prod => prod.id === id));
    }, 500);
  });
};