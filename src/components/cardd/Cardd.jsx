import React from "react";
import { Link } from "react-router-dom";

function Cardd() {
  return (
    <>
      <Link to={"deteill"} className="card">
        <img src="./public/w.png" alt="" />
        <div className="buk">
          <h4>Pink watch</h4>
          <h4>$870</h4>
        </div>
      </Link>
    </>
  );
}

export default Cardd;
