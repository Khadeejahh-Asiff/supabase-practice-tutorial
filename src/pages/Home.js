import { useEffect, useState } from "react";
import supabase from "../config/SupabaseClient";
import { Link } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState("created_at");

  const getData = async () => {
    const { data, error } = await supabase
      .from("Products")
      .select()
      .order(order, { ascending: true });

    if (error) {
      setError(error);
      setData(null);
    } else {
      setData(data);
      setError(null);
    }
  };

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order]);

  const handleDelete = async (id) => {
    const { data, error } = await supabase
      .from("Products")
      .delete()
      .eq("id", id)
      .select();
    if (error) {
      console.log("Supabase error:", error);
    }
    if (data) {
      console.log("Product deleted:", data);
      getData();
    }
  };

  return (
    <div className="home-container">
      <h2 className="title">Products Data</h2>
      <div className="order-controls">
        <label htmlFor="order">Order by:</label>
        <select
          id="order"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        >
          <option value="created_at">Date Created</option>
          <option value="name">Name</option>
          <option value="price">Price</option>
          <option value="quantity">Quantity </option>
        </select>
      </div>

      {error && <p className="error">Error fetching data: {error.message}</p>}

      {data ? (
        <div className="products-grid">
          {data.map((item) => (
            <div key={item.id} className="product-card">
              <h3>{item.name}</h3>
              <p>
                <strong>Price:</strong> ${item.price}
              </p>
              <p>
                <strong>Quantity:</strong> {item.quantity}
              </p>
              <button className="view-details-button">
                <Link className="view-button-link" to={`/${item.id}`}>
                  View Details
                </Link>
              </button>
              <button
                className="delete-button"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="loading">Loading...</p>
      )}
    </div>
  );
};

export default Home;
