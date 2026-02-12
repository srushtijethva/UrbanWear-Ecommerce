import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="navbar align-content-center pt-2">
        <h2 className="logo">UrbanWear</h2>

        <ul className="nav-links ">
          
          <li>
            <button
              className="button"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasWithBothOptions"
              aria-controls="offcanvasWithBothOptions"
            >
              <i className="fa-solid fa-cart-arrow-down text-white ms-3"></i>
            </button>
            
          </li>
        </ul>
      </nav>
    </>
  );
};
export default Navbar;
