import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import { Link } from "react-router-dom";

const plants = [
  // Indoor Plants
  {
    id: 1,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2b2c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Spider Plant",
    category: "Indoor Plants",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "ZZ Plant",
    category: "Indoor Plants",
    price: 449,
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Monstera",
    category: "Indoor Plants",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1614594895309-6e3bb3e9f1a4?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Areca Palm",
    category: "Indoor Plants",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=400&q=80"
  },

  // Succulents
  {
    id: 7,
    name: "Aloe Vera",
    category: "Succulents",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 8,
    name: "Jade Plant",
    category: "Succulents",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1565052921680-9c2c3c8e0f2e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 9,
    name: "Echeveria",
    category: "Succulents",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 10,
    name: "Haworthia",
    category: "Succulents",
    price: 279,
    image:
      "https://images.unsplash.com/photo-1525490829609-d166ddb58678?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 11,
    name: "Zebra Haworthia",
    category: "Succulents",
    price: 329,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 12,
    name: "String of Pearls",
    category: "Succulents",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=400&q=80"
  },

  // Flowering Plants
  {
    id: 13,
    name: "Rose Plant",
    category: "Flowering Plants",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1496062031456-07b8f162a322?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 14,
    name: "Hibiscus",
    category: "Flowering Plants",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 15,
    name: "Orchid",
    category: "Flowering Plants",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1566907225472-514a8a6b5f2f?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 16,
    name: "Marigold",
    category: "Flowering Plants",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1509223197845-458d87318791?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 17,
    name: "Petunia",
    category: "Flowering Plants",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 18,
    name: "Geranium",
    category: "Flowering Plants",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1523430117704-5f9f7f7e8f4d?auto=format&fit=crop&w=400&q=80"
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const categories = [
    "Indoor Plants",
    "Succulents",
    "Flowering Plants"
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isInCart = (plantId) => {
    return cartItems.some((item) => item.id === plantId);
  };

  return (
    <div className="product-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">Paradise Nursery</Link>
        </div>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">
            🛒 Cart ({totalItems})
          </Link>
        </div>
      </nav>

      {/* Page Heading */}
      <div className="product-header">
        <h1>Paradise Nursery Plants</h1>
        <p>Choose from our beautiful collection of plants.</p>
      </div>

      {/* Categories */}
      {categories.map((category) => (
        <section className="plant-category" key={category}>
          <h2>{category}</h2>

          <div className="plant-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <div className="plant-card" key={plant.id}>

                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-image"
                  />

                  <h3>{plant.name}</h3>

                  <p>₹{plant.price}</p>

                  <button
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.id)}
                  >
                    {isInCart(plant.id)
                      ? "Added to Cart"
                      : "Add to Cart"}
                  </button>

                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
