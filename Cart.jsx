import React from "react";

const Cart = ({ cart, removeFromCart, increase, decrease, total }) => {
  console.log(cart);

  return (
    <div className="offcanvas offcanvas-end" id="offcanvasWithBothOptions">
      <div className="offcanvas-header">
        <h2 className="title">Review Your Cart</h2>
        <button className="btn-close" data-bs-dismiss="offcanvas"></button>
      </div>

      <div className="offcanvas-body">

        {cart.map(item => (
          <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 border p-2">
            <div className="d-flex align-items-center">
              <img src={item.image} width="60" />

              <div className="ms-3 ">
                <p className="fw-bold mb-0">{item.title.slice(0, 20)}</p>
                <p className="mb-0">${item.price}</p>

                <button
                  className="br mt-2 p-2 btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>


            <div className="text-center border rounded">
              <button className="btn btn-light w-100" onClick={() => increase(item.id)}>+</button>

              <div className="fw-bold py-1">{item.qty}</div>

              <button className="btn btn-light w-100" onClick={() => decrease(item.id)}>-</button>
            </div>

          </div>

        ))}
        
      </div>
      <div className="mt-4 border-top py-4 ps-3">
          <h5><b className="title">Total Amount </b>: ${total.toFixed(2)}</h5>
          <button className="button px-3 py-2 mt-2">Buy Now</button>
        </div>
    </div>
  );
};


export default Cart;
