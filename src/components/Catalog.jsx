import React from "react";
import "../styles/Catalog.css";

function Catalog() {
  const products = [
    {
      id: 1,
      name: "Street Tee",
      price: "₱ 1000",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Urban Hoodie",
      price: "₱ 500",
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Denim Jacket",
      price: "₱ 500",
      // ✅ new verified working denim jacket photo
      img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="catalog">
      <h2>Shop the Look</h2>
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Catalog;
