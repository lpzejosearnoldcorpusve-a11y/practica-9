import React, { useEffect } from 'react';
import {Entity, Scene} from 'aframe-react';
import Hello from './component/hello';


const App: React.FC = () => {

  useEffect(() => {
    const box = document.querySelector('a-box');
    if (box) {
      box.addEventListener('click', () => {
        box.setAttribute('color', 'green');
      });
    }
    // Any A-Frame related setup can go here if needed
  }, []);


  return (
    <Scene> 
      {/* <Entity primitive="a-box" position={{ x: 0, y: 1, z: -3 }} rotation={{ x: 0, y: 45, z: 0 }} color="#4CC3D9" /> */}
      <Entity primitive= "a-sky"
        src = "../viagalactica.jpg"
       />

      

       <Entity primitive="a-camera"
       position= "0 1.6 0">  
        
        <Entity primitive = "a-cursor" />

       </Entity>

       <Entity 
       primitive = "a-box"
       position = "0 1 -3"
       height = "1"
       width = "1"
       depth = "1"
       color = "#4CC3D9"
       />

       <Hello name = "Fabricio" />
      

    </Scene>
  );

}


export default App;
