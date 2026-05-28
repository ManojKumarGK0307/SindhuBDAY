import React, { useEffect, useRef, useState } from 'react'

const LoveLetter = () => {
    const lettersData = [
        {
            id: 1,
            name: "Manoj",
            msg: "Happy Birthday to the one my heart chooses every single day, the love of my life, my forever, my everything 🤍",
        },
        {
            id: 2,
            name: "Manoj",
            msg: "The day you became mine was the day my life slowly started feeling softer, calmer, and more beautiful. You didn’t just become my girlfriend… you became the person my heart feels safest with.",
        },
        {
            id: 3,
            name: "Manoj",
            msg: "Every time I imagine my future, it never feels complete without you in it. In every dream I have — it’s always your hand I want to hold, your smile I want beside me, and your love I want for the rest of my life.",
        },
        {
            id: 4,
            name: "Manoj",
            msg: "You are not just my girlfriend, Sindhu… you are the person who made me understand what it feels like to be truly loved, cared for, and emotionally safe. And on your birthday, I just want you to know how precious you are to my heart",
        },
        {
            id: 5,
            name: "Manoj",
            msg: "Every memory we created together became one of my favorite parts of life — our late-night talks, random laughs, emotional moments, small fights, caring words, and all those little seconds where it felt like the world disappeared and it was only us.",
        },
        {
            id: 6,
            name: "Manoj",
            msg: "You deserve the softest love, the happiest life, the calmest peace, and all the beautiful things this world can offer… because your heart is one of the purest and most loving hearts I have ever known.",
        },
        {
            id: 7,
            name: "Manoj",
            msg: "Even through distance, you became my closest person. No matter where I go, what I do, or how my day feels… somehow my heart always searches for you first. That’s how deeply you became part of me.",
        },
        {
            id: 8,
            name: "Manoj",
            msg: "This birthday is special to me too… because the person I love more than anyone else in this world was born today. And honestly, I’ll forever be thankful to life for bringing you into mine.",
        },
        {
            id: 9,
            name: "Manoj",
            msg: "One day, when we finally sit together after all this waiting, I know I’ll look at you and quietly realize that every difficult moment, every distance, and every wait was worth it… because it all led me to you.",
        },
        {
            id: 10,
            name: "Manoj",
            msg: "No matter how many birthdays pass, one thing will never change — I will always choose you, protect you, care for you, understand you, and love you with the same pure heart that fell for you in the beginning.",
        },
        {
            id: 11,
            name: "Manoj",
            msg: "I don’t think you even realize how much your existence changed me. The way I smile more, care more, feel more alive, and dream more beautifully now… so much of that happened because you entered my life.",
        },
        {
            id: 12,
            name: "Manoj",
            msg: "The best feeling in my life is knowing that no matter how difficult my day gets, somewhere in this world there is a girl named Sindhu who loves me, cares for me, and holds my heart so gently.",
        },
        {
            id: 13,
            name: "Manoj",
            msg: "Your birthday reminds me that the most precious thing life ever gave me was not luck, money, or success… it was you. Because nothing in this world feels more valuable to me than your heart",
        },
        {
            id: 14,
            name: "Manoj",
            msg: "I hope one day we read all these memories together while sitting side by side, smiling at how deeply we loved each other even before life finally brought us together forever.",
        },
        {
            id: 15,
            name: "Manoj",
            msg: "No matter how many people exist in this world, my heart already made its decision long ago. Its favorite place, favorite feeling, favorite person, and favorite future will always be you.",
        },
        {
            id: 16,
            name: "Manoj",
            msg: "You deserve a love that never makes you question your worth… because your heart is already rare, genuine, and beautiful exactly the way it is. The way you care, love, and protect people you hold close says everything about what kind of girl you truly are.",
        },
        {
            id: 17,
            name: "Manoj",
            msg: "No matter how much happiness this world gives you, I still feel you deserve even more… because girls like you are not common. Your softness, your loyalty, your caring heart, and the way you love so deeply make you someone truly unforgettable.",
        },
        {
            id: 18,
            name: "Manoj",
            msg: "One thing I will always admire about you is your heart. Even when you go through your own emotions, you still try to care for the people you love, still try to make them happy, and still give your love sincerely. That’s why you deserve the purest happiness in life.",
        },

    ];
    const [openEnvelope, setOpenEnvelope] = useState(false);
    const [letters, setLetters] = useState([]);
    const [zIndexCounter, setZIndexCounter] = useState(10);
    const lettersContainerRef = useRef(null);
    useEffect(() => {
        setLetters(lettersData);
    }, []);
    // Drag logic
    const handleMouseDown = (e) => {
        const isTouch = e.type === "touchstart";
        const startEvent = isTouch ? e.touches[0] : e;

        if (startEvent.target.tagName === "BUTTON") return;

        const letterEl = e.currentTarget;

        const rect = letterEl.getBoundingClientRect();

        const offsetX = startEvent.clientX - rect.left;
        const offsetY = startEvent.clientY - rect.top;

        const startLeft = rect.left + window.scrollX;
        const startTop = rect.top + window.scrollY;

        letterEl.style.transform = "none";
        letterEl.classList.remove("-translate-x-1/2");
        letterEl.classList.remove("-translate-y-1/2");

        letterEl.style.position = "absolute";
        letterEl.style.left = `${startLeft}px`;
        letterEl.style.top = `${startTop}px`;
        letterEl.style.margin = 0;
        letterEl.style.zIndex = zIndexCounter;

        const moveAt = (posX, posY) => {
            letterEl.style.left = `${posX - offsetX}px`;
            letterEl.style.top = `${posY - offsetY}px`;
        };

        const onMouseMove = (moveEvent) => {
            const ev = isTouch ? moveEvent.touches[0] : moveEvent;
            moveAt(ev.clientX, ev.clientY);
        };

        const onMouseUp = () => {
            if (isTouch) {
                document.removeEventListener("touchmove", onMouseMove);
                document.removeEventListener("touchend", onMouseUp);
            } else {
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
            }
        };

        if (isTouch) {
            document.addEventListener("touchmove", onMouseMove);
            document.addEventListener("touchend", onMouseUp);
        } else {
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseup", onMouseUp);
        }
    };


    const handleCloseLetter = (id) => {
        setLetters((prev) => prev.filter((l) => l.id !== id));
    };


    return (
        <main className='munna bg-[#8b0000] h-screen w-full overflow-hidden'>
            <section className="munna cssletter z-10">
                <div className={`envelope ${openEnvelope ? "active" : ""}`}>
                    <button
                        className="munna heart"
                        id="openEnvelope"
                        aria-label="Open Envelope"
                        onClick={() => setOpenEnvelope(true)}
                    >
                        <span className="munna heart-text">Open</span>
                    </button>
                    <div className="munna envelope-flap text-black relative">
                        <div className='munna absolute left-1/2 top-[20%] -translate-x-1/2 flex items-center justify-center flex-col md:gap-y-2'>
                            <span className='munna font-sriracha md:text-2xl text-lg'>18 Little Things About You That My Heart Will Never Forget</span>
                            <span className='munna font-dancingScript md:text-3xl text-xl'>Dear Sindhu🤍</span>
                        </div>
                    </div>
                    <div className="munna envelope-folds">
                        <div className="munna envelope-left"></div>
                        <div className="munna envelope-right"></div>
                        <div className="munna envelope-bottom"></div>
                    </div>
                </div>

                <div className="munna letters" ref={lettersContainerRef}>
                    {letters.map((letter) => (
                        <blockquote
                            key={letter.id}
                            className="munna letter center -translate-x-1/2 -translate-y-1/2"
                            id={letter.id}
                            tabIndex={0}
                            style={{
                                position: 'absolute',
                                top: window.innerWidth < 768 ? '53%' : '50%',
                                left: window.innerWidth < 768 ? '50%' : '50%',
                                transform: 'none',
                            }}

                            onMouseDown={(e) => handleMouseDown(e, letter.id)}
                            onTouchStart={handleMouseDown}
                        >
                            <button
                                className="munna closeLetter"
                                title={`Close ${letter.name}'s letter`}
                                onClick={() => handleCloseLetter(letter.id)}
                            >
                                Close {letter.name}'s letter
                            </button>
                            <p>{letter.msg}</p>
                            <cite>{letter.name}</cite>
                        </blockquote>
                    ))}
                </div>
            </section>


            {/* ------------------ Heart Beating  */}
            <div className="munna heart-container absolute top-[20%] md:left-20 left-6">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    className="munna heartBeating md:w-[150px] w-[110px] h-[200px]"
                >
                    <path
                        d="M471.7 73.6c-54.5-46.4-136-38.3-186.4 15.8L256 120.6l-29.3-31.2C176.3 35.3 94.8 27.2 40.3 73.6-18 125.4-13.3 221 43 273.7l187.3 177.6a24 24 0 0032.4 0L469 273.7c56.3-52.8 61-148.3 2.7-200.1z"
                        fill="#b10505"
                    />
                </svg>
            </div>
            <div className="munna heart-container absolute bottom-[10%] md:right-20 right-6 rotate-180">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    className="munna heartBeating md:w-[150px] w-[110px] h-[200px]"
                >
                    <path
                        d="M471.7 73.6c-54.5-46.4-136-38.3-186.4 15.8L256 120.6l-29.3-31.2C176.3 35.3 94.8 27.2 40.3 73.6-18 125.4-13.3 221 43 273.7l187.3 177.6a24 24 0 0032.4 0L469 273.7c56.3-52.8 61-148.3 2.7-200.1z"
                        fill="#b10505"
                    />
                </svg>
            </div>
            {/* ------------------ Heart Falling  */}
            <div className="munna snowflakes z-0">
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />  </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
                <div className="munna snowflake">
                    <img src="https://i.pinimg.com/originals/96/c7/8b/96c78bc8ab873498b763798793d64f62.png" width="25" />
                </div>
            </div>
        </main>
    )
}

export default LoveLetter