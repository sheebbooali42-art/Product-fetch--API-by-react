import React, { useEffect, useState } from "react";

export default function Products() {
  const [products, setproducts] = useState([]);
  // const [toggle, setsettoggle] = useState(false);

  async function getproducts() {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    setproducts(data.products);
  }

  useEffect(() => {
    getproducts();
  }, []);

  return (
    <div className="container">
      <div className="row"> 
        {products.map((data) => {
          return (
            
            <div key={data.id} className={ "card m-3"}style={{ width: "18rem" }}>
              <img
                src={data.thumbnail}
                className="card-img-top"
                alt={data.title}
              />
              <div className="card-body">
                <h5 className="card-title">{data.title}</h5>
                <p className="card-text">{data.description}</p>
              </div>

              <div className="card-body">
                <strong className="card-link me-4">
                  ₹ {data.price}
                </strong>
                <strong className="card-link ms-5">
                  Rating: {data.rating}
                </strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}