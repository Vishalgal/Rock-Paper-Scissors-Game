import React, { useState } from "react";
import Hearder from "./Hearder";
import Page1 from "../pages/Page1";
import Page2 from "../pages/Page2";
import Modal from "./Modal";
import closeLogo from "../assets/images/icon-close.svg";
import rulesImage from "../assets/images/image-rules.svg";

export default function Home() {
    const [Page, setPage] = useState(() => <Page1 hendelClick={hendelClick} />);
    const [score, setScore] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    // Function to handle the click event
    function hendelClick(e) {
        const selectedValue = e.currentTarget.value;
        setPage(() => (
            <Page2
                youSelect={selectedValue}
                setPage={setPage}
                score={score}
                setScore={setScore}
                hendelClick={hendelClick}
            />
        ));
    }

    return (
        <div
            className={`pt-7.5 w-full min-h-screen font-custome  bg-radial-[at_50%_0%] from-[hsl(214,47%,23%)] to-[hsl(237,49%,15%)] md:pt-12`}
        >
            <Hearder score={score} />
            <main className="text-[1em] m-auto flex flex-col items-center justify-between md:relative md:max-w-341.5 md:flex-row md:items-end md:p-7.5 md:text-[2em]">
                <div className="h-[526px] relative md:h-[510px] md:mx-auto md:pl-35 md:pt-8">
                    {Page}
                </div>
                <button
                    className="mb-13 px-9 pt-[9px] pb-1.5 text-[15px] font-bold text-white tracking-[3px] border-3 border-[hsl(217,16%,45%)] rounded-lg md:justify-self-end md:mb-0"
                    onClick={() => setIsOpen(true)}
                >
                    RULES
                </button>
                <Modal
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    Headers={
                            <h2 className="text-2xl font-bold text-[hsl(229,25%,31%)]">
                                RULES
                            </h2>
                    }
                    Footers={
                        <button
                            onClick={() => setIsOpen(false)}
                            className="cursor-pointer md:absolute top-4 right-4 md:top-10 md:right-7.5"
                        >
                            <img src={closeLogo} alt="Close Button" />
                        </button>
                    }
                >
                    <img
                        src={rulesImage}
                        alt="Rules"
                        className="w-[90%] h-[90%] max-w-[400px] max-h-[400px] "
                    />
                </Modal>
            </main>
        </div>
    );
}
