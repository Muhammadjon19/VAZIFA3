import React from "react";
import "./Deteill.css"
function Deteill() {
  return (
    <>
      <div className="deteil">
        <div className="container">
          <div className="men">
            <img src="./public/item image.png" alt="" />
          </div>
          <div className="sen">
            <h3>Pink Watch</h3>
            <h3>$870.00</h3>
            <p>
              Justo, cum feugiat imperdiet nulla molestie ac vulputate
              scelerisque amet. Bibendum adipiscing platea blandit sit sed quam
              semper rhoncus. Diam ultrices maecenas consequat eu tortor orci,
              cras lectus mauris, cras egestas quam venenatis neque.
            </p>
            <div className="btns">
              <button>Buy now</button>
              <button>Buy now</button>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="section2">
          <h1>Smart Watches</h1>
          <div className="cards">
            <div className="card">
              <img src="./public/w.png" alt="" />
              <div className="buk">
                <h4>Pink watch</h4>
                <h4>$870</h4>
              </div>
            </div>
            <div className="card">
              <img src="./public/w.png" alt="" />
              <div className="buk">
                <h4>Pink watch</h4>
                <h4>$870</h4>
              </div>
            </div>
            <div className="card">
              <img src="./public/w.png" alt="" />
              <div className="buk">
                <h4>Pink watch</h4>
                <h4>$870</h4>
              </div>
            </div>
            <div className="card">
              <img src="./public/w.png" alt="" />
              <div className="buk">
                <h4>Pink watch</h4>
                <h4>$870</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Deteill;
