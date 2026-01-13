import axios from "axios";
import { useState } from "react";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "", sku: "", quantity: 0, price: 0, threshold: 5
  });

  const submit = async () => {
    await axios.post("http://localhost:5000/api/products", form);
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Add Product</h2>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="SKU" onChange={e => setForm({...form, sku: e.target.value})} />
      <input type="number" placeholder="Quantity" onChange={e => setForm({...form, quantity: e.target.value})} />
      <input type="number" placeholder="Price" onChange={e => setForm({...form, price: e.target.value})} />
      <button onClick={submit}>Save</button>
    </div>
  );
}
