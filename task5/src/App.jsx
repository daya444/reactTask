import React, { useEffect, useState } from "react";
import "./App.css";
import { Counter } from "./assets/Counter";

function App() {
  return(
      <Counter/>
  )

  // const [products, setProducts] = useState([]);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetch("https://fakestoreapi.com/products")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       setProducts(data);
  //       setLoading(false);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //       setLoading(false);
  //     });
  // }, []);

  // return (
  //   <div className="container">
  //     <h1>🛒 Online Product Store</h1>

  //     {loading ? (
  //       <h2 className="loading">Loading Products...</h2>
  //     ) : (
  //       <div className="product-container">
  //         {products.map((product) => (
  //           <div className="card" key={product.id}>
  //             <img src={product.image} alt={product.title} />

  //             <h3>{product.title}</h3>

  //             <p className="category">
  //               Category: {product.category}
  //             </p>

  //             <p className="price">
  //               ₹ {Math.round(product.price * 85)}
  //             </p>

  //             <p className="rating">
  //               ⭐ {product.rating.rate} ({product.rating.count} Reviews)
  //             </p>

  //             <button>View Product</button>
  //           </div>
  //         ))}
  //       </div>
  //     )}
  //   </div>
  // );
}

export default App;