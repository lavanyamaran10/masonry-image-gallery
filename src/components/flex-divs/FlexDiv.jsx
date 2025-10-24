import React from 'react'
import './flexdiv.css';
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
const FlexDiv = () => {
  return (
    <div className='flex-main'>
      <h1 className='header'>This is example for flex</h1>
      <div className='flex-container-div'>
        <div className='flex-item'><img src={dog1} alt='' className='flex-image flex-image1' /></div>
        <div className='flex-item'><img src={dog2} alt='' className='flex-image flex-image2' /></div>
        <div className='flex-item'><img src={dog3} alt='' className='flex-image flex-image3' /></div>
        <div className='flex-item'><img src={dog4} alt='' className='flex-image flex-image4' /></div>
        <div className='flex-item'><img src={dog5} alt='' className='flex-image flex-image5' /></div>
        <div className='flex-item'><img src={dog6} alt='' className='flex-image flex-image6' /></div>
        <div className='flex-item'><img src={dog7} alt='' className='flex-image flex-image7' /></div>
        <div className='flex-item'><img src={dog8} alt='' className='flex-image flex-image8' /></div>
        <div className='flex-item'><img src={dog9} alt='' className='flex-image flex-image9' /></div>
        <div className='flex-item'><img src={dog10} alt='' className='flex-image flex-image10' /></div>
        <div className='flex-item'><img src={dog11} alt='' className='flex-image flex-image11' /></div>
        <div className='flex-item'><img src={dog12} alt='' className='flex-image flex-image12' /></div>
         <div className='flex-item'><img src={dog13} alt='' className='flex-image flex-image13' /></div>
        <div className='flex-item'><img src={dog14} alt='' className='flex-image flex-image14' /></div>
        <div className='flex-item'><img src={dog15} alt='' className='flex-image flex-image15' /></div>
      </div>
    </div>
  )
}

export default FlexDiv
