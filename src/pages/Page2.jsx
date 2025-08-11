import React, { useEffect, useState } from "react";
import PaperLogo from "../component/PaperLogo";
import RockLogo from "../component/RockLogo";
import ScissorsLogo from "../component/ScissorsLogo";
import Page1 from "../pages/Page1";

export default function Page2({ youSelect, setPage, score, setScore, hendelClick }) {
    const [result, setResult] = useState(""); // State to hold the result of the game

    // State to hold the house's selection
    const [houseSelection, setHouseSelection] = useState("");

    const logos = {
        rock:RockLogo,
        paper:PaperLogo,
        scissors:ScissorsLogo,
    }

    const YourLogo = logos[youSelect] || PaperLogo;
    const AiLogo = logos[houseSelection] || "";

    function resultCalculation(yourChoice, houseChoice, setScore) {
        if (yourChoice === houseChoice) {
            return "DRAW";
        } else if (
            (yourChoice === "rock" && houseChoice === "scissors") ||
            (yourChoice === "paper" && houseChoice === "rock") ||
            (yourChoice === "scissors" && houseChoice === "paper")
        ) {  
            setScore((prevScore) => prevScore + 1); // Increment score for win
        return "YOU WIN";
    } else {
        setScore((prevScore) => (prevScore > 0 ? prevScore - 1 : 0)); // Decrement score for loss (ensure it doesn't go below 0)
        return "YOU LOSE";
        }
        
    }

    function aiselection() {
        const choices = ["rock", "paper", "scissors"];
        const randomIndex = Math.floor(Math.random() * choices.length);
        const selectedChoice = choices[randomIndex];
        setHouseSelection(selectedChoice);
        return selectedChoice;
    }

    // This function should handle the logic for the house's selection
    useEffect(() => {
        setTimeout(() => {
            aiselection()
        }, 2000);
    }, []);

    useEffect(() => {
        houseSelection && setResult(resultCalculation(youSelect, houseSelection, setScore));
    }, [houseSelection]); // Run this effect whenever houseSelection changes
   
    return (
        <div
            className={`page2 mt-24.5 text-white tracking-[1.5px] grid grid-cols-2 place-items-center gap-x-11 gap-y-7 md:mt-2.5 ${
                result ? "xl:gap-x-10" : "xl:gap-x-24"
            } xl:gap-y-15 md:tracking-[3px]`}
        >
            <div className="h-32.5 w-32.5 flex items-center justify-center -translate-x-[0%] -translate-y-[0%] md:h-50 md:w-50 xl:h-73 xl:w-73 lg:row-end-2">
                <YourLogo />
            </div>
            <div className="h-32.5 w-32.5 flex items-center justify-center -translate-x-[0%] -translate-y-[0%] md:h-50 md:w-50 xl:h-73 xl:w-73 lg:row-end-2">
                {houseSelection ? (
                    <AiLogo />
                ) : (
                    <div className="h-27 w-27 bg-[#0000001a] rounded-full md:h-55 md:w-55"></div>
                )}
            </div>
            <div className="md:text-2xl xl:row-end-1">YOU PICKED</div>
            <div
                className={`md:text-2xl xl:row-end-1 ${
                    result ? "xl:col-end-4" : ""
                }`}
            >
                THE HOUSE PICKED
            </div>
            <div
                className={`mt-7.5 col-span-2 ${
                    result ? "flex" : "hidden"
                } flex-col items-center justify-center xl:row-end-2 xl:col-end-3 xl:col-span-1 xl:mt-0`}
            >
                <h2 className="text-[3.5em] tracking-normal pb-1.5 md:text-[1.8em]">
                    {result}
                </h2>
                <button
                    className="px-14 py-3 bg-white text-[hsl(237,49%,15%)] rounded-md tracking-[3px] cursor-pointer md:text-[0.5em]"
                    onClick={() =>
                        setPage(() => <Page1 hendelClick={hendelClick} />)
                    }
                >
                    PLAY AGAIN
                </button>
            </div>
        </div>
    );
}
