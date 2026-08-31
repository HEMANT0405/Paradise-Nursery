import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateQuantity,
  removeItem
} from "./CartSlice";
import { Link } from "react-router-dom";

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1
      })
    );
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1
        })
      );
    }
  };

  const deleteItem = (id) => {
    dispatch(removeItem(id));
  };

  const checkout = () => {
    alert("Checkout Coming Soon!");
  };

  return (
    <div className="cart-page">

      {/* Navbar */}
      <nav className="navbar">

        <div className="navbar-brand">
          <Link to="/">
            Paradise Nursery
          </Link>
        </div>

        <div className="navbar-links">
          <Link to="/">Home</Link>

          <Link to="/plants">
            Plants
          </Link>

          <Link to="/cart">
            🛒 Cart ({totalItems})
          </Link>
        </div>

      </nav>

      {/* Shopping Cart */}
      <div className="cart-container">

        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (

          <div className="empty-cart">
            <h2>Your cart is empty</h2>

            <Link to="/plants">
              Continue Shopping
            </Link>
          </div>

        ) : (

          <>
            {cartItems.map((item) => (

              <div
                className="cart-item"
                key={item.id}
              >

                {/* Thumbnail */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                {/* Plant Information */}
                <div className="cart-item-details">

                  <h2>
                    {item.name}
                  </h2>

                  <p>
                    Unit Price: ₹{item.price}
                  </p>

                  <p>
                    Quantity: {item.quantity}
                  </p>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        decreaseQuantity(item)
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item)
                      }
                    >
                      +
                    </button>

                  </div>

                  {/* Individual Total */}
                  <p>
                    Total: ₹
                    {item.price * item.quantity}
                  </p>

                  {/* Delete */}
                  <button
                    onClick={() =>
                      deleteItem(item.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

            {/* Cart Summary */}
            <div className="cart-summary">

              <h2>
                Total Cart Amount: ₹
                {totalAmount}
              </h2>

              <button
                onClick={checkout}
              >
                Checkout
              </button>

              <Link
                to="/plants"
                className="continue-shopping"
              >
                Continue Shopping
              </Link>

            </div>

          </>

        )}

      </div>

    </div>
  );
}

export default CartItem;
