import React, { useState, useEffect } from 'react';
import ProductService from '../services/product.service';
import AuthService from '../services/auth.service'; // <-- Import AuthService

function ProductList() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  
  const [currentProduct, setCurrentProduct] = useState({ id: null, name: '', price: '' });
  const [isEditing, setIsEditing] = useState(false);

  // --- ADD THIS LINE ---
  // Get the current user's role
  const userRole = AuthService.getCurrentUserRole();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    ProductService.getAllProducts()
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error('Error fetching products:', error);
        setMessage('Could not fetch products. Are you logged in?');
      });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct({ ...currentProduct, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // --- ADD ROLE CHECK ---
    if (userRole !== 'ROLE_ADMIN') {
        setMessage('You are not authorized to perform this action.');
        return;
    }

    if (isEditing) {
      ProductService.updateProduct(currentProduct.id, {
        name: currentProduct.name,
        price: parseFloat(currentProduct.price),
      })
        .then(() => {
          setMessage('Product updated successfully!');
          resetForm();
          loadProducts();
        })
        .catch((error) => {
            console.error('Error updating product:', error);
            setMessage('Error updating product. Check console.');
        });
    } else {
      ProductService.createProduct({
        name: currentProduct.name,
        price: parseFloat(currentProduct.price),
      })
        .then(() => {
          setMessage('Product added successfully!');
          resetForm();
          loadProducts();
        })
        .catch((error) => {
            console.error('Error adding product:', error);
            setMessage('Error adding product. Check console.');
        });
    }
  };

  const handleEdit = (product) => {
    setIsEditing(true);
    setCurrentProduct({
      id: product.id,
      name: product.name,
      price: product.price,
    });
  };

  const handleDelete = (id) => {
    // --- ADD ROLE CHECK ---
    if (userRole !== 'ROLE_ADMIN') {
        setMessage('You are not authorized to perform this action.');
        return;
    }

    ProductService.deleteProduct(id)
      .then(() => {
        setMessage('Product deleted successfully!');
        loadProducts();
      })
      .catch((error) => {
          console.error('Error deleting product:', error);
          setMessage('Error deleting product. Check console.');
      });
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentProduct({ id: null, name: '', price: '' });
  };

  return (
    <div className="product-container">
      <h2>Product Management</h2>
      {message && <p className="message">{message}</p>}

      {/* --- CONDITIONAL RENDERING FOR ADMIN FORM --- */}
      {userRole === 'ROLE_ADMIN' && (
        <form onSubmit={handleSubmit} className="product-form">
          <h3>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={currentProduct.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={currentProduct.price}
            onChange={handleInputChange}
            required
          />
          <button type="submit">{isEditing ? 'Update' : 'Add'}</button>
          {isEditing && <button type="button" onClick={resetForm}>Cancel</button>}
        </form>
      )}
      {/* --- END OF CONDITIONAL FORM --- */}


      <h3>Product List</h3>
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            {/* --- CONDITIONAL HEADER --- */}
            {userRole === 'ROLE_ADMIN' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>₹ {product.price.toFixed(2)}</td>
              
              {/* --- CONDITIONAL BUTTONS --- */}
              {userRole === 'ROLE_ADMIN' && (
                <td>
                  <button onClick={() => handleEdit(product)}>Edit</button>
                  <button onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;