import React from "react";
import "./Ticher.css";
import Boxx from "../../components/boxx/Boxx";
function Ticher() {
  return (
    <>
      <div className="container">
        <div className="btn">
          <div className="cards">
            <div className="card">
              <img src="./public/d.png" alt="" />
              <div className="bal">
                <h3>Iphone 13</h3>
                <h3>$1500.00</h3>
              </div>
              <h2>$1500.00</h2>
              <h1>X</h1>
            </div>
            <br />
            <hr />
            <br />
            <div className="card">
              <img src="./public/d.png" alt="" />
              <div className="bal">
                <h3>Iphone 13</h3>
                <h3>$1500.00</h3>
              </div>
              <h2>$1500.00</h2>
              <h1>X</h1>
            </div>
            <br />
            <hr />
            <br />
          </div>
          <div className="k">
            <button>Update cart</button>
            <button>Continue shopping</button>
            <Boxx/>
          </div>
        </div>
      </div>
    </>
  );
}

export default Ticher;
