import React from "react";
const products = [
  { id: 1, name: "Laptop", price: 70000 },
  { id: 2, name: "Headphones", price: 650 },
  { id: 3, name: "Keyboard", price: 6990 },
  { id: 4, name: "Mouse", price: 599 },
  { id: 5, name: "Smartwatch", price: 8999 },
  { id: 6, name: "USB Drive (64GB)", price: 520 },
];


const ProductList = ({ addToCart }) => {
  return (
    <div>
      <h2>Tech Products</h2>
      <div className="product-list">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(ProductList);
