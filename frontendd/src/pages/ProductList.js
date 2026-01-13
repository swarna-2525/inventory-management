import axios from "axios";
import { useEffect, useState } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    setProducts(products.filter(p => p._id !== id));
  };

  return (
    <div>
      <h2>Products</h2>
      <a href="/add">Add</a> | <a href="/low-stock">Low Stock</a> | 
      <a href="http://localhost:5000/api/products/report/csv"> Download CSV</a>

      <table>
        <thead>
          <tr>
            <th>Name</th><th>SKU</th><th>Qty</th><th>Price</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id} style={{ color: p.quantity < p.threshold ? "red" : "black" }}>
              <td>{p.name}</td>
              <td>{p.sku}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
              <td>
                <button onClick={() => window.location.href=`/edit/${p._id}`}>Edit</button>
                <button onClick={() => deleteProduct(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
