import React from "react";
import { Link } from "react-router-dom";

function Boxx() {
  return (
    <>
      <Link to={"value"} className="h">
        <button>Proceed to checkout</button>
      </Link>
    </>
  );
}

export default Boxx;
