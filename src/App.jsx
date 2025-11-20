import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import bac from "./assets/entrepreneuretc.png";
import lg from "./assets/logo1.png";
import at from "./assets/Vector.png";
import git from "./assets/gitlogo.png";
import lin from "./assets/in.png";
import Berries from "./Berries";
import About from "./About";
import zzz from "./assets/zzz.jpeg";
import wd from "./assets/wd.png";
import gg from "./assets/gg.png";
import atz from "./assets/atz.webp";
function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <div className="screen">
        <div className="container">
          <div className="side">
            <img src={lg}></img>
            <div className="sideHeader">
              <h3 className="rh">About me</h3>
              <h3 className="rh">Skills</h3>
              <h3 className="rh">Portfolio</h3>
              <h3>
                <button className="cont">CONTACT ME</button>
              </h3>
            </div>
          </div>
          <div className="name">
            <div>
              <h2>Hi, I am</h2>
              <h1>Faizuddin</h1>
              <h3 className="end">Front-end Developer / UI Designer</h3>
              <div className="logo">
                <img src={at}></img>
                <img src={git}></img>
                <img src={lin}></img>
              </div>
            </div>
            <div className="rhz">
              <div className="lag" style={{ display: "flex", gap: "10px" }}>
                <img className="these" src={wd}></img>
                <img className="these" src={atz}></img>
                <img className="these" src={gg}></img>
              </div>
              <div>
                <h3 className="guy">WE ARE SEARCHING THESE GUY</h3>
                <h1 className="want">WANTED lIST NO.1</h1>
              </div>
              <img className="fzz" src={zzz}></img>
              <h1 className="re">REWARD $JOB</h1>
            </div>
          </div>
        </div>
      </div>
      <Berries></Berries>
      <About></About>
    </div>
  );
}

export default App;
