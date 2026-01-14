
import "../css/Landing.css";
import Navbar from "../utils/Navbar"

import {  useNavigate } from "react-router-dom";

export default function LandingPage() {

    let router = useNavigate();
    return(
        <div className="hero-bg">
            <Navbar></Navbar>

            <div className="landing-content-box">
                <h1>Discover what’s possible<br></br> when teams connect.</h1>
                <h5>The solution brings teams and customers together through streamlined communication<br></br> improving collaboration and overall productivity.</h5>
                <br></br>
                <button type="button" className="btn btn-light" onClick={()=>{router("/auth")}}><i class="fa-solid fa-paper-plane"></i> Get Started</button> &nbsp; &nbsp;
                <button type="button" className="btn btn-outline-light" onClick={()=>{router("/knowmore")}}><i className="fa-solid fa-magnifying-glass"></i> Know More..</button>
            </div>
        </div>
    )
}


