import { useParams } from "react-router-dom";
import supabase from "../config/SupabaseClient";
import { useEffect, useState } from "react";

const Update = () => {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const fetchData = async () => {
    const { data, error } = await supabase
      .from("Products")
      .select()
      .eq("id", id);

    if (error) {
      console.log(error);
    }
    if (data) {
      setName(data[0].name);
      setPrice(data[0].price);
      setQuantity(data[0].quantity);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || price <= 0 || quantity < 0) {
      console.log("Validation error: Please fill in all fields correctly.");
      return;
    }
    const { data, error } = await supabase
      .from("Products")
      .update([{ name, price, quantity }])
      .eq("id", id)
      .select();
    if (error) {
      console.log("Supabase error:", error);
    }
    if (data) {
      console.log("Product updated:", data);
    }
  };

  return (
    <div className="page update">
      <h2>Update Product {id}</h2>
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
        <button type="submit">Update Product</button>
      </form>
    </div>
  );
};

export default Update;
