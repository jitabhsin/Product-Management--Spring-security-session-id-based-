import axios from '../api'; // <-- Make sure this imports from '../api'

const getAllProducts = () => {
  return axios.get('/products/all'); // <-- Use relative path
};

const createProduct = (product) => {
  // This is line 8, which was failing in your log
  return axios.post('/products/add', product); // <-- Use relative path
};

const updateProduct = (id, product) => {
  return axios.put(`/products/${id}`, product); // <-- Use relative path
};

const deleteProduct = (id) => {
  return axios.delete(`/products/${id}`); // <-- Use relative path
};

const ProductService = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};

export default ProductService;