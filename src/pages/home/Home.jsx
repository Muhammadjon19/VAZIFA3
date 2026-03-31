import React from "react";
import "./Home.css";
import Card from "../../components/card/Card";
import Cardd from "../../components/cardd/Cardd";
function Home() {
  return (
    <>
      <div className="hero">
        <div className="heroInfo">
          <div className="container">
            <div className="bay">
              <h1>Your Products are great.</h1>
              <button>Shop Product</button>
            </div>
            <div className="imgs">
              <img src="./public/a.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      <main>
        <div className="container">
          <div className="section1">
            <h1>Mobile Products</h1>
            <div className="cards">
              <Card/>
              <Card/>
              <Card/>
              <Card/>
            </div>
          </div>
          <div className="section2">
            <h1>Smart Watches</h1>
            <div className="cards">
              <Cardd/>
              <Cardd/>
              <Cardd/>
              <Cardd/>
            </div>
          </div>

          <div className="section3">
            <h1>Latest Posts</h1>
            <div className="cards">
              <div className="card">
                <img src="./public/g.png" alt="" />
                <p>feb 22, 2023 - Gadgets</p>
                <h3>Get some cool gadgets in 2023</h3>
              </div>
              <div className="card">
                <img src="./public/g.png" alt="" />
                <p>feb 22, 2023 - Gadgets</p>
                <h3>Get some cool gadgets in 2023</h3>
              </div>
              <div className="card">
                <img src="./public/g.png" alt="" />
                <p>feb 22, 2023 - Gadgets</p>
                <h3>Get some cool gadgets in 2023</h3>
              </div>
            </div>
          </div>
          <div className="section4">
            <p>
              “Tempus oncu enim pellen tesque este pretium in neque, elit morbi
              sagittis lorem habi mattis Pellen tesque pretium feugiat vel morbi
              suspen dise sagittis lorem habi tasse morbi.”
            </p>
            <h4>Emma Chamberlin</h4>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
