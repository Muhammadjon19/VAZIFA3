import React from "react";
import { Link } from "react-router-dom";

function Card() {
  return (
    <>
      <Link to={"deteil"} className="card">
        <img src="./public/q1.png" alt="" />
        <div className="buk">
          <h4>Mobile Products</h4>
          <h4>$980</h4>
        </div>
      </Link>
    </>
  );
}

export default Card;
