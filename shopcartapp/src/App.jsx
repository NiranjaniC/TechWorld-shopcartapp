import React, { useReducer, useMemo, useCallback, useRef } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";

const initialState = {
  items: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      } else {
        return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
      }

    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
}

const App = () => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const checkoutCount = useRef(0);

  const addToCart = useCallback(
    (product) => dispatch({ type: "ADD_ITEM", payload: product }),
    [dispatch]
  );

  const removeFromCart = useCallback(
    (id) => dispatch({ type: "REMOVE_ITEM", payload: id }),
    [dispatch]
  );

  const total = useMemo(() => {
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discount = subtotal > 500 ? subtotal * 0.25 : 0;
    return { subtotal, discount, final: subtotal - discount };
  }, [state.items]);

  const handleCheckout = () => {
    checkoutCount.current += 1;
    alert(`Checkout clicked ${checkoutCount.current} times!`);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Poppins, sans-serif" }}>
      <h1>TechHome - A Shopping Cart App</h1>
      <ProductList addToCart={addToCart} />
      <Cart
        cartItems={state.items}
        removeFromCart={removeFromCart}
        total={total}
        handleCheckout={handleCheckout}
      />
    </div>
  );
};

export default App;
