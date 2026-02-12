import React, { useEffect, useState } from "react";
import ProductDetails from "./ProductDetails";

const Products = ({ addToCart }) => {
  const [products, SetProducts] = useState([]);

  useEffect(() => {
    async function getdata() {
      console.log("load..");

      let response = await fetch("https://fakestoreapi.com/products");
      let data = await response.json();

      SetProducts(data);
    }

    getdata();
  }, []);

  return (
    <>
      <div className="product pt-4 ps-4 ">
        <h2 className="text text-center fw-semibold mt-5">Featured Products</h2>
        <hr className="w-10 mx-auto " />
        <div className="d-flex flex-wrap mt-5 container mx-auto ">
          {products.map((p) => (
            <div className=" col-lg-3 col-md-4 col-sm-5 col-11 ms-sm-4 ms-md-0  my-3">
              <div className="col-md-11 h-300 br p-3">
                <div>
                  <div
                    className="text-end"
                    key={p.id}
                    data-bs-toggle="modal"
                    data-bs-target={`#productModal${p.id}`}
                  >
                    <button className="btn br1 mb-3">
                      <i className="fa-solid fa-eye"></i>
                    </button>
                  </div>
                  <div className="text-center">
                    <img
                      src={p.image}
                      style={{ width: "150px", height: "180px" }}
                      alt=""
                    />
                  </div>

                  <p className="text-start mt-4 title">
                    {p.title?.length > 20
                      ? p.title.slice(0, 20) + "..."
                      : p.title}
                  </p>
                  <h6 className="text-start mt-3 category">{p.category}</h6>
                  <p className="text-start mt-2 fw-bolder">Price: ${p.price}</p>
                  <button
                    className="button "
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasWithBothOptions"
                    aria-controls="offcanvasWithBothOptions"
                    onClick={() => addToCart(p)}
                  >
                    ADD TO CART
                  </button>
                </div>
                <ProductDetails p={p} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
