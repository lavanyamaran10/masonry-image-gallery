import React from "react";
import "./mainContent.css";
import dog1 from "../../assets/dog1.jpg";
import dog2 from "../../assets/dog2.jpg";
import dog3 from "../../assets/dog3.jpg";
import dog4 from "../../assets/dog4.jpg";
import dog5 from "../../assets/dog5.jpg";
import dog6 from "../../assets/dog6.jpg";
import dog7 from "../../assets/dog7.jpg";
import dog8 from "../../assets/dog8.jpg";
import dog9 from "../../assets/dog9.jpg";
import dog10 from "../../assets/dog10.jpg";
import dog11 from "../../assets/dog11.jpg";
import dog12 from "../../assets/dog12.jpg";
import dog13 from "../../assets/dog13.jpg";
import dog14 from "../../assets/dog14.jpg";
import dog15 from "../../assets/dog15.jpg";
import dog16 from "../../assets/dog16.jpg";
import dog17 from "../../assets/dog17.jpg";
const MainContent = () => {
  return (
    <div className="main-content">
      <h1>My Favorite Dogs</h1>
      <div className="flex-container">
        <div>
          <img src={dog1} alt="Dog Image" className="flex-item flex-item-1"/>
          <p>I'm so happy today</p>
        </div>
        <div>
          <img src={dog2} alt="Dog Image" className="flex-item flex-item-2"/>
          <p>I see thoese nugs</p>
        </div>
        <div>
          <img src={dog3} alt="Dog Image" className="flex-item flex-item-3" />
          <p>I love you so much</p>
        </div>
        <div>
          <img src={dog4} alt="Dog Image"className="flex-item flex-item-4" />
          <p>I'm the baby of this house</p>
        </div>
        <div>
          <img src={dog5} alt="Dog Image" className="flex-item flex-item-5"/>
          <p>Are you gunna throw the ball?</p>
        </div>
        <div>
          <img src={dog6} alt="Dog Image" className="flex-item flex-item-6"/>
          <p>c'mon friend</p>
        </div>
        <div>
          <img src={dog7} alt="Dog Image" className="flex-item flex-item-7"/>
          <p>A rose for mummy</p>
        </div>
        <div>
          <img src={dog8} alt="Dog Image" className="flex-item flex-item-8"/>
          <p>You gunna finish that?</p>
        </div>
        <div>
          <img src={dog9} alt="Dog Image" className="flex-item flex-item-9"/>
          <p>We can't afford a cat!</p>
        </div>
        <div>
          <img src={dog10} alt="Dog Image" className="flex-item flex-item-10"/>
          <p>Dis my fren!</p>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
