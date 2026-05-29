import React from "react";
import { Link } from "react-router";
import "./VideoPage.css";

const VideoPage = () => {


const videoUrl = "https://youtu.be/woiOKREFpmA";

return (
    <div className="video-page">

        <div className="glow glow1"></div>
        <div className="glow glow2"></div>
        <div className="glow glow3"></div>

        <div className="floating butterfly b1">🦋</div>
        <div className="floating butterfly b2">🦋</div>
        <div className="floating butterfly b3">🦋</div>

        <div className="sparkle s1">✨</div>
        <div className="sparkle s2">✨</div>
        <div className="sparkle s3">✨</div>

        <div className="video-card">

            <div className="small-heading">
                For Sindhu 🤍
            </div>

            <h1>
                Something I Wanted You To Hear From Me
            </h1>

            <p className="message">
                Even though miles separate us,
                my heart has always found its way to you.
            </p>

            <p className="message">
                Before this birthday ends,
                there is something I wanted you to hear directly from me.
            </p>

            <p className="message">
                Not through text.
                <br />
                Not through letters.
                <br />
                Just me...
                talking to the most beautiful part of my life.
            </p>

            <button
                className="video-btn"
                onClick={() => window.open(videoUrl, "_blank")}
            >
                🎥 Watch The Message I Recorded For You 🤍
            </button>

            <Link to="/final-message" className="final-link">
    🤍 One Last Thing...
</Link>

            <p className="footer-text">
                Forever Yours,
                <br />
                Manoj 🤍
            </p>

        </div>

    </div>
);


};

export default VideoPage;
