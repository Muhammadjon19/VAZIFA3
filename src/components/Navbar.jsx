import React from "react";
import { NavLink } from "react-router-dom";
import Box from "./box/Box";

function Navbar() {
  return (
    <>
      <nav>
        <div className="container">
          <div className="logo">
            <img src="./public/logo.png" alt="" />
          </div>

          <ul>
            <li>
              <NavLink to={"/"}>Home</NavLink>
              <a href="">Pages</a>
              <a href="">About</a>
              <a href="">Blogs</a>
              <a href="">Contact</a>
            </li>
          </ul>
          <div className="icon">
            <i class="fa-solid fa-magnifying-glass"></i>
            <Box/>
          </div>
        </div>
      </nav>
      <br />
      <hr />
      <br />
    </>
  );
}

export default Navbar;
