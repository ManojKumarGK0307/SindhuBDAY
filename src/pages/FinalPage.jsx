import React from "react";
import { Link } from "react-router";
import "./FinalPage.css";

const FinalPage = () => {
return ( <div className="final-page">


        <div className="final-glow glow1"></div>
        <div className="final-glow glow2"></div>

        <div className="final-card">

            <div className="final-subtitle">
                For Sindhu 🤍
            </div>

            <h1>
                One Last Thing...
            </h1>

            <p>
                Thank you for existing.
            </p>

            <p>
                Thank you for loving me in ways that made me feel understood.
            </p>

            <p>
                Thank you for staying beside me through every smile,
                every overthinking moment,
                every difficult day,
                and every beautiful memory we created together.
            </p>

            <p>
                You became my comfort when I needed peace,
                my strength when I felt weak,
                and my happiness when life felt heavy.
            </p>

            <p>
                No matter how many birthdays come and go...
                my heart will always choose you.
            </p>

            <p>
                Thank you for becoming the most beautiful part of my life.
            </p>

            <div className="signature">
                Forever Yours,
                <br />
                Manoj 🤍
            </div>

            <Link to="/" className="back-home">
                🤍 Go Back To The Beginning
            </Link>

        </div>

    </div>
);


};

export default FinalPage;