import React from "react";

const ProductDetails = ({ p }) => {
  return (
    <div
      className="modal fade h-500"
      id={`productModal${p.id}`}
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-scrollable modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{p.title}</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          
          <div className="modal-body text-center ">
           <div>
             <img
              src={p.image}
              style={{ width: "180px", height: "200px" }}
              alt=""
            />

            <h6 className="mt-3">{p.category}</h6>
           </div>
           <div>
            <p className="mt-2 fw-bold">Price: ${p.price}</p>
            <p className="mt-2">{p.description}</p>

            <button className="button mt-3">ADD TO CART</button>
           </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};
    
export default ProductDetails;
