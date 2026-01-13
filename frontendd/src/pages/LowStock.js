import axios from "axios";
import { useEffect, useState } from "react";

export default function LowStock() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products/low-stock")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2>Low Stock Products</h2>
      <ul>
        {products.map(p => (
          <li key={p._id}>{p.name} - {p.quantity}</li>
        ))}
      </ul>
    </div>
  );
}
