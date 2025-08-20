import { useState } from "react";
import supabase from "../config/SupabaseClient";

const Create = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || price <= 0 || quantity < 0) {
      console.log("Validation error: Please fill in all fields correctly.");
      return;
    }
    const { data, error } = await supabase
      .from("Products")
      .insert([{ name, price, quantity }]);
    if (error) {
      console.log("Supabase error:", error);
    } else {
      setName("");
      setPrice(0);
      setQuantity(0);
      console.log("Product created:", data);
    }
  };

  return (
    <div className="create-container">
      <h2 className="create-title">Add New Product</h2>
      <form onSubmit={handleSubmit} className="create-form">
        <input
          type="text"
          placeholder="Product Name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          id="price"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          id="quantity"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button type="submit">Create Product</button>
      </form>
    </div>
  );
};

export default Create;
