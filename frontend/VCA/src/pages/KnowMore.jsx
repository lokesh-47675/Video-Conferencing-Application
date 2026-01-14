
import "../css/KnowMore.css";
import Navbar from "../utils/Navbar"
export default function KnowMore() {
  return(
        <div className="hero-bg">
            <Navbar></Navbar>
            <div>
                <div className="knowmore-content-box">
                    <div className="feature">
                        <h5><i class="fa-solid fa-video"></i> Video Meetings</h5>
                        <h6>High-quality video conferencing with support for large groups.</h6>
                        <h5><i class="fa-solid fa-audio-description"></i> Audio Conferencing</h5>
                        <h6>Clear and reliable voice communication during meetings.</h6>
                        <h5><i class="fa-solid fa-message"></i> Chat & Messaging</h5>
                        <h6>Instant text communication for individuals and groups.</h6>
                        <h5><i class="fa-solid fa-computer"></i> Screen Sharing</h5>
                        <h6>Share screens, presentations, and applications in real time.</h6>
                        <h5><i class="fa-solid fa-record-vinyl"></i> Meeting Recording</h5>
                        <h6>Record meetings for later review and reference.</h6>
                        <h5><i class="fa-solid fa-people-group"></i> Breakout Rooms</h5>
                        <h6>Divide participants into smaller groups for focused discussions.</h6>

                    </div>
                    <br></br>
                    <img src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" height="400px" width="700px"></img>
                </div>
            </div>
        </div>

  )
}