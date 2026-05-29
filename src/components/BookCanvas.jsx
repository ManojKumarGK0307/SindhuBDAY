import React, { useEffect, useRef } from 'react'
import orihime from '../assets/sindhu2.jpg'
import { GiCrossMark } from 'react-icons/gi'

const BookCanvas = ({ active, setActive }) => {

    const dropdownRef = useRef(null)

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setActive(true)
        }
    }

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div className={`boxMail ${active ? 'hidden opacity-0 pointer-events-none' : 'opacity-100 visible'}`}>

            {/* Close Button */}
            <div onClick={() => setActive(!active)} className="crossAll">
                <GiCrossMark className="text-white" />
            </div>

            <div
                ref={dropdownRef}
                className={`boxMail-container duration-500 -translate-y-1/2 ${active ? 'top-0' : ' top-1/2'}`}
            >

                {/* FRONT CARD */}
                <div className="card1">

                    <div className="cover-text-wrapper">

                        <h4 className="username">
                            Dear Sindhu 🤍
                            <span className="underline"></span>
                        </h4>

                        <h3 className="cover-title">
                            Happy Birthday Baby!
                        </h3>

                        <p className="cover-subtitle">
                            A perfectttt message just for you...
                            Not just only a message its my whole heart 💌
                        </p>

                    </div>

                    {/* IMAGE */}
                    <div className="userImg">
                        <img src={orihime} alt="Recipient's Photo" />
                    </div>

                    {/* Decorations */}
                    <div className="hello-kitty-bow-pattern"></div>

                    <div className="card1-decoration-sparkle"></div>

                    <svg className="deco-shape top-right-star" viewBox="0 0 100 100">
                        <polygon
                            points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35"
                            fill="rgba(255, 255, 255, 0.6)"
                        />
                    </svg>

                    <svg className="deco-shape bottom-left-ring" viewBox="0 0 100 100">
                        <circle
                            cx="50"
                            cy="50"
                            r="45"
                            stroke="rgba(255, 255, 255, 0.7)"
                            strokeWidth="5"
                            fill="none"
                        />

                        <circle
                            cx="50"
                            cy="50"
                            r="20"
                            fill="rgba(255, 255, 255, 0.3)"
                        />
                    </svg>

                </div>

                {/* BACK CARD */}
                <div className="card2">

                    <div className="card2-content">

                        <h3 className="card2-recipient">
                            To You!
                        </h3>

                        {/* MESSAGE SECTION */}
                        <div
                            className="card2-message-text italic"
                            style={{
                                height: "330px",
                                overflowY: "auto",
                                paddingRight: "10px",
                                scrollBehavior: "smooth",
                                fontSize: "15px",
                                lineHeight: "1.8",
                                scrollbarWidth: "thin",
                            }}
                        >

                            <article style={{ marginBottom: '14px' }}>
                                Happy Birthday, Sindhu 🤍
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                From the day you entered my life,
                                everything inside me slowly started changing
                                in the most beautiful way possible.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                Before you, I never knew a person could become
                                someone’s peace, strength, comfort,
                                happiness, and home all at once…
                                but you became all of that for me naturally.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                You didn’t just give me love, Sindhu…
                                you gave meaning to my life.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                The way you care for me,
                                understand me,
                                stay with me through every emotion,
                                and love me so purely made me feel something
                                I had never truly felt before — worthy.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                Because of you,
                                I started believing in myself more.

                                Because of you,
                                my heart became softer,
                                calmer,
                                and happier.

                                Because of you,
                                life started feeling beautiful
                                even on difficult days.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                You are not just important to me…
                                you are the reason behind so many smiles
                                I carry every day.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                No matter where I go,
                                what I do,
                                or how life changes around me,
                                one thing inside me always stays constant —
                                my heart choosing you again and again.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                You became the safest place for my emotions,
                                the person I want to share every second with,
                                and the only one who makes my heart feel complete
                                just by existing.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                And honestly, Sindhu…
                                sometimes I look at you and wonder
                                how one person can love,
                                care,
                                and understand me this deeply
                                while still carrying such a beautiful heart of her own.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                You deserve every happiness in this world.
                                You deserve peace,
                                soft love,
                                endless care,
                                warm hugs,
                                real loyalty,
                                and a life filled with beautiful moments.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                On your birthday,
                                I don’t just want to celebrate
                                the day you were born…
                                I want to celebrate you.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                The girl who changed my life without even trying.
                                The girl who became my happiness,
                                my comfort,
                                my motivation,
                                and the love of my life.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                And no matter how many birthdays pass,
                                one thing will never change —
                                I will always love you
                                with the same depth,
                                the same honesty,
                                and the same pure heart.
                            </article>

                            <article style={{ marginBottom: '14px' }}>
                                Thank you for existing, Sindhu.
                                Thank you for loving me.
                                Thank you for becoming
                                the most beautiful part of my life. 🤍
                            </article>

                            <article style={{ marginTop: '20px' }}>
                                Forever Yours,
                                <br />
                                Manoj 🤍
                            </article>

                        </div>

                        {/* Decorations */}
                        <div className="card2-decoration"></div>

                        <div className="corner-ribbon top-left">
                            <svg
                                className='w-13 h-13 absolute -top-5 -rotate-50 -left-4'
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 128 128"
                            >
                                {/* SVG remains same */}
                            </svg>
                        </div>

                        <div className="corner-ribbon bottom-right"></div>

                        <div className="confetti-dots"></div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default BookCanvas