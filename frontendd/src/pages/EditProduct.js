import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const [form, setForm] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setForm(res.data.find(p => p._id === id)));
  }, [id]);

  const update = async () => {
    await axios.put(`http://localhost:5000/api/products/${id}`, form);
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Edit Product</h2>
      <input value={form.name || ""} onChange={e => setForm({...form, name: e.target.value})}/>
      <input value={form.sku || ""} onChange={e => setForm({...form, sku: e.target.value})}/>
      <input type="number" value={form.quantity || 0} onChange={e => setForm({...form, quantity: e.target.value})}/>
      <input type="number" value={form.price || 0} onChange={e => setForm({...form, price: e.target.value})}/>
      <button onClick={update}>Update</button>
    </div>
  );
}
