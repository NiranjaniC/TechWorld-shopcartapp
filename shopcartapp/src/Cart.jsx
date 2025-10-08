import React from "react";

const Cart = ({ cartItems, removeFromCart, total, handleCheckout }) => {
  return (
    <div className="cart-section">
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              <span>
                {item.name} × {item.quantity} — ₹{item.price * item.quantity}
              </span>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}

      <hr />
      <div className="cart-summary">
        <p>Subtotal: ₹{total.subtotal}</p>
        <p>Discount: ₹{total.discount}</p>
        <h3>Total: ₹{total.final}</h3>
      </div>

      <button onClick={handleCheckout}>Checkout</button>
    </div>
  );
};

export default React.memo(Cart);
